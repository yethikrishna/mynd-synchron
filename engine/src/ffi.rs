//! FFI bindings for Node.js integration
//!
//! Provides Neon bindings to expose the Rust sync engine to Node.js

use neon::prelude::*;
use neon::types::JsPromise;
use std::sync::Arc;
use tokio::runtime::Runtime;
use serde_json::Value;

use super::{SyncEngine, SyncContext, EngineConfig, ResolutionStrategy};

lazy_static::lazy_static! {
    static ref ENGINE: Arc<SyncEngine> = Arc::new(SyncEngine::new());
    static ref RUNTIME: Runtime = Runtime::new().unwrap();
}

fn create_context(mut cx: FunctionContext) -> JsResult<JsObject> {
    let source = cx.argument::<JsString>(0)?.value(&mut cx);
    let target = cx.argument::<JsString>(1)?.value(&mut cx);

    let ctx = SyncContext::new(source, target);
    
    let obj = cx.empty_object();
    
    let id = cx.string(ctx.id.to_string());
    obj.set(&mut cx, "id", id)?;
    
    let source = cx.string(ctx.source);
    obj.set(&mut cx, "source", source)?;
    
    let target = cx.string(ctx.target);
    obj.set(&mut cx, "target", target)?;
    
    let version = cx.number(ctx.version as f64);
    obj.set(&mut cx, "version", version)?;
    
    let timestamp = cx.string(ctx.timestamp.to_rfc3339());
    obj.set(&mut cx, "timestamp", timestamp)?;

    Ok(obj)
}

fn sync(mut cx: FunctionContext) -> JsResult<JsPromise> {
    let source = cx.argument::<JsString>(0)?.value(&mut cx);
    let target = cx.argument::<JsString>(1)?.value(&mut cx);
    let data_obj = cx.argument::<JsObject>(2)?;

    let channel = cx.channel();
    let (deferred, promise) = cx.promise();

    // Convert JS object to HashMap
    let keys = data_obj.get_own_property_names(&mut cx)?;
    let mut data = std::collections::HashMap::new();
    
    for i in 0..keys.len(&mut cx) {
        let key = keys.get(&mut cx, i)?.downcast_or_throw::<JsString, _>(&mut cx)?;
        let key_str = key.value(&mut cx);
        let val = data_obj.get(&mut cx, key)?;
        
        // Simple conversion - in production use serde for proper serialization
        data.insert(key_str, Value::Null);
    }

    let mut ctx = SyncContext::new(source, target);
    ctx.data = data;

    let engine = ENGINE.clone();

    RUNTIME.spawn(async move {
        let result = engine.sync(ctx).await;
        
        deferred.settle_with(&channel, move |mut cx| {
            match result {
                Ok(synced_ctx) => {
                    let obj = cx.empty_object();
                    
                    let id = cx.string(synced_ctx.id.to_string());
                    obj.set(&mut cx, "id", id)?;
                    
                    let success = cx.boolean(true);
                    obj.set(&mut cx, "success", success)?;
                    
                    let version = cx.number(synced_ctx.version as f64);
                    obj.set(&mut cx, "version", version)?;
                    
                    Ok(obj)
                }
                Err(e) => {
                    let err = cx.error(e.to_string())?;
                    cx.throw(err)
                }
            }
        });
    });

    Ok(promise)
}

fn get_active_sync_count(mut cx: FunctionContext) -> JsResult<JsNumber> {
    let count = ENGINE.get_active_sync_count();
    Ok(cx.number(count as f64))
}

fn update_config(mut cx: FunctionContext) -> JsResult<JsUndefined> {
    let max_concurrent = cx.argument::<JsNumber>(0)?.value(&mut cx) as usize;
    
    let mut config = ENGINE.get_config();
    config.max_concurrent_syncs = max_concurrent;
    
    ENGINE.update_config(config);
    
    Ok(cx.undefined())
}

fn get_config(mut cx: FunctionContext) -> JsResult<JsObject> {
    let config = ENGINE.get_config();
    
    let obj = cx.empty_object();
    
    let max_concurrent = cx.number(config.max_concurrent_syncs as f64);
    obj.set(&mut cx, "maxConcurrentSyncs", max_concurrent)?;
    
    let timeout = cx.number(config.sync_timeout_ms as f64);
    obj.set(&mut cx, "syncTimeoutMs", timeout)?;
    
    let retries = cx.number(config.retry_attempts as f64);
    obj.set(&mut cx, "retryAttempts", retries)?;
    
    let logging = cx.boolean(config.enable_logging);
    obj.set(&mut cx, "enableLogging", logging)?;

    Ok(obj)
}

fn get_engine_info(mut cx: FunctionContext) -> JsResult<JsObject> {
    let obj = cx.empty_object();
    
    let version = cx.string(env!("CARGO_PKG_VERSION"));
    obj.set(&mut cx, "version", version)?;
    
    let name = cx.string(env!("CARGO_PKG_NAME"));
    obj.set(&mut cx, "name", name)?;
    
    let description = cx.string(env!("CARGO_PKG_DESCRIPTION"));
    obj.set(&mut cx, "description", description)?;
    
    let active_syncs = cx.number(ENGINE.get_active_sync_count() as f64);
    obj.set(&mut cx, "activeSyncs", active_syncs)?;

    Ok(obj)
}

#[neon::main]
fn main(mut cx: ModuleContext) -> NeonResult<()> {
    cx.export_function("createContext", create_context)?;
    cx.export_function("sync", sync)?;
    cx.export_function("getActiveSyncCount", get_active_sync_count)?;
    cx.export_function("updateConfig", update_config)?;
    cx.export_function("getConfig", get_config)?;
    cx.export_function("getEngineInfo", get_engine_info)?;
    Ok(())
}
