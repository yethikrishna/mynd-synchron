//! MYND Synchron - High-performance context synchronization engine
//!
//! This crate provides the core synchronization logic for cross-application
//! context synchronization, including conflict resolution, state management,
//! and data serialization.

pub mod conflict_resolution;
pub mod state_manager;
pub mod serialization;
pub mod ffi;

use std::collections::HashMap;
use std::sync::Arc;
use dashmap::DashMap;
use parking_lot::RwLock;
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use chrono::{DateTime, Utc};
use thiserror::Error;
use tracing::{info, warn, error};

pub use conflict_resolution::*;
pub use state_manager::*;
pub use serialization::*;

#[derive(Error, Debug)]
pub enum SyncError {
    #[error("Conflict resolution failed: {0}")]
    ConflictResolutionFailed(String),
    
    #[error("Serialization error: {0}")]
    SerializationError(String),
    
    #[error("State error: {0}")]
    StateError(String),
    
    #[error("Connection error: {0}")]
    ConnectionError(String),
    
    #[error("Validation error: {0}")]
    ValidationError(String),
}

pub type Result<T> = std::result::Result<T, SyncError>;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SyncContext {
    pub id: Uuid,
    pub source: String,
    pub target: String,
    pub data: HashMap<String, serde_json::Value>,
    pub timestamp: DateTime<Utc>,
    pub version: u64,
    pub metadata: HashMap<String, String>,
}

impl SyncContext {
    pub fn new(source: String, target: String) -> Self {
        Self {
            id: Uuid::new_v4(),
            source,
            target,
            data: HashMap::new(),
            timestamp: Utc::now(),
            version: 1,
            metadata: HashMap::new(),
        }
    }

    pub fn with_data(mut self, data: HashMap<String, serde_json::Value>) -> Self {
        self.data = data;
        self
    }

    pub fn increment_version(&mut self) {
        self.version += 1;
        self.timestamp = Utc::now();
    }
}

#[derive(Debug, Clone)]
pub struct SyncEngine {
    state_manager: Arc<StateManager>,
    conflict_resolver: Arc<ConflictResolver>,
    active_syncs: Arc<DashMap<Uuid, SyncContext>>,
    config: Arc<RwLock<EngineConfig>>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct EngineConfig {
    pub max_concurrent_syncs: usize,
    pub conflict_resolution_strategy: ResolutionStrategy,
    pub enable_logging: bool,
    pub sync_timeout_ms: u64,
    pub retry_attempts: u32,
}

impl Default for EngineConfig {
    fn default() -> Self {
        Self {
            max_concurrent_syncs: 100,
            conflict_resolution_strategy: ResolutionStrategy::LatestWins,
            enable_logging: true,
            sync_timeout_ms: 30000,
            retry_attempts: 3,
        }
    }
}

impl SyncEngine {
    pub fn new() -> Self {
        Self {
            state_manager: Arc::new(StateManager::new()),
            conflict_resolver: Arc::new(ConflictResolver::new()),
            active_syncs: Arc::new(DashMap::new()),
            config: Arc::new(RwLock::new(EngineConfig::default())),
        }
    }

    pub fn with_config(config: EngineConfig) -> Self {
        Self {
            state_manager: Arc::new(StateManager::new()),
            conflict_resolver: Arc::new(ConflictResolver::with_strategy(config.conflict_resolution_strategy)),
            active_syncs: Arc::new(DashMap::new()),
            config: Arc::new(RwLock::new(config)),
        }
    }

    pub async fn sync(&self, mut context: SyncContext) -> Result<SyncContext> {
        info!("Starting sync operation: {}", context.id);
        
        if self.active_syncs.len() >= self.config.read().max_concurrent_syncs {
            return Err(SyncError::StateError("Max concurrent syncs reached".into()));
        }

        self.active_syncs.insert(context.id, context.clone());

        let result = self.perform_sync(&mut context).await;

        self.active_syncs.remove(&context.id);

        match result {
            Ok(ctx) => {
                info!("Sync completed successfully: {}", ctx.id);
                Ok(ctx)
            }
            Err(e) => {
                error!("Sync failed: {} - {}", context.id, e);
                Err(e)
            }
        }
    }

    async fn perform_sync(&self, context: &mut SyncContext) -> Result<SyncContext> {
        // Validate context
        self.validate_context(context)?;

        // Check for conflicts
        let conflicts = self.state_manager.detect_conflicts(context).await?;
        
        if !conflicts.is_empty() {
            warn!("Detected {} conflicts for sync {}", conflicts.len(), context.id);
            *context = self.conflict_resolver.resolve(context, conflicts).await?;
        }

        // Update state
        self.state_manager.update_state(context).await?;

        // Increment version
        context.increment_version();

        Ok(context.clone())
    }

    fn validate_context(&self, context: &SyncContext) -> Result<()> {
        if context.source.is_empty() || context.target.is_empty() {
            return Err(SyncError::ValidationError("Source and target must be specified".into()));
        }
        Ok(())
    }

    pub fn get_active_sync_count(&self) -> usize {
        self.active_syncs.len()
    }

    pub fn update_config(&self, config: EngineConfig) {
        *self.config.write() = config;
    }

    pub fn get_config(&self) -> EngineConfig {
        self.config.read().clone()
    }
}

impl Default for SyncEngine {
    fn default() -> Self {
        Self::new()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn test_sync_context_creation() {
        let ctx = SyncContext::new("Notion".into(), "Obsidian".into());
        assert_eq!(ctx.source, "Notion");
        assert_eq!(ctx.target, "Obsidian");
        assert_eq!(ctx.version, 1);
    }

    #[tokio::test]
    async fn test_engine_creation() {
        let engine = SyncEngine::new();
        assert_eq!(engine.get_active_sync_count(), 0);
    }
}
