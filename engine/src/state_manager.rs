//! State management module for MYND Synchron
//!
//! Manages synchronization state, version tracking, and conflict detection
//! using high-performance concurrent data structures.

use std::collections::HashMap;
use std::sync::Arc;
use dashmap::DashMap;
use parking_lot::RwLock;
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use chrono::{DateTime, Utc};
use tracing::info;
use super::{SyncContext, SyncError, Result, Conflict};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StateEntry {
    pub id: Uuid,
    pub key: String,
    pub value: serde_json::Value,
    pub version: u64,
    pub timestamp: DateTime<Utc>,
    pub source: String,
    pub checksum: String,
}

impl StateEntry {
    pub fn new(key: String, value: serde_json::Value, source: String) -> Self {
        let checksum = format!("{:x}", md5::compute(value.to_string()));
        Self {
            id: Uuid::new_v4(),
            key,
            value,
            version: 1,
            timestamp: Utc::now(),
            source,
            checksum,
        }
    }

    pub fn update(&mut self, value: serde_json::Value) {
        self.value = value;
        self.version += 1;
        self.timestamp = Utc::now();
        self.checksum = format!("{:x}", md5::compute(self.value.to_string()));
    }
}

#[derive(Debug, Clone)]
pub struct StateManager {
    state: Arc<DashMap<String, StateEntry>>,
    version_history: Arc<DashMap<String, Vec<StateEntry>>>,
    sync_history: Arc<RwLock<Vec<SyncContext>>>,
}

impl StateManager {
    pub fn new() -> Self {
        Self {
            state: Arc::new(DashMap::new()),
            version_history: Arc::new(DashMap::new()),
            sync_history: Arc::new(RwLock::new(Vec::new())),
        }
    }

    pub async fn get(&self, key: &str) -> Option<StateEntry> {
        self.state.get(key).map(|entry| entry.clone())
    }

    pub async fn set(&self, key: String, value: serde_json::Value, source: String) -> StateEntry {
        let entry = if let Some(mut existing) = self.state.get_mut(&key) {
            existing.update(value);
            existing.clone()
        } else {
            let new_entry = StateEntry::new(key.clone(), value, source);
            self.state.insert(key.clone(), new_entry.clone());
            new_entry
        };

        // Add to version history
        self.version_history
            .entry(key)
            .or_insert_with(Vec::new)
            .push(entry.clone());

        entry
    }

    pub async fn delete(&self, key: &str) -> Option<StateEntry> {
        self.state.remove(key).map(|(_, entry)| entry)
    }

    pub async fn update_state(&self, context: &SyncContext) -> Result<()> {
        info!("Updating state for sync: {}", context.id);

        for (key, value) in &context.data {
            self.set(key.clone(), value.clone(), context.source.clone()).await;
        }

        // Record in sync history
        self.sync_history.write().push(context.clone());

        Ok(())
    }

    pub async fn detect_conflicts(&self, context: &SyncContext) -> Result<Vec<Conflict>> {
        let mut conflicts = Vec::new();

        for (key, incoming_value) in &context.data {
            if let Some(existing) = self.state.get(key) {
                let incoming_checksum = format!("{:x}", md5::compute(incoming_value.to_string()));
                
                if incoming_checksum != existing.checksum {
                    let conflict = Conflict::new(
                        key.clone(),
                        incoming_value.clone(),
                        existing.value.clone(),
                    );
                    conflicts.push(conflict);
                }
            }
        }

        Ok(conflicts)
    }

    pub fn get_version_history(&self, key: &str) -> Option<Vec<StateEntry>> {
        self.version_history.get(key).map(|history| history.clone())
    }

    pub fn get_all_keys(&self) -> Vec<String> {
        self.state.iter().map(|entry| entry.key().clone()).collect()
    }

    pub fn get_state_size(&self) -> usize {
        self.state.len()
    }

    pub fn get_sync_history(&self, limit: usize) -> Vec<SyncContext> {
        let history = self.sync_history.read();
        history.iter().rev().take(limit).cloned().collect()
    }

    pub fn clear(&self) {
        self.state.clear();
        self.version_history.clear();
        self.sync_history.write().clear();
    }
}

impl Default for StateManager {
    fn default() -> Self {
        Self::new()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn test_state_entry_creation() {
        let entry = StateEntry::new(
            "test_key".into(),
            serde_json::json!("test_value"),
            "Notion".into(),
        );
        assert_eq!(entry.key, "test_key");
        assert_eq!(entry.version, 1);
    }

    #[tokio::test]
    async fn test_state_manager_set_get() {
        let manager = StateManager::new();
        let entry = manager
            .set("key".into(), serde_json::json!("value"), "Test".into())
            .await;
        
        assert_eq!(entry.key, "key");
        
        let retrieved = manager.get("key").await;
        assert!(retrieved.is_some());
    }

    #[tokio::test]
    async fn test_version_increment() {
        let manager = StateManager::new();
        manager
            .set("key".into(), serde_json::json!("v1"), "Test".into())
            .await;
        let entry = manager
            .set("key".into(), serde_json::json!("v2"), "Test".into())
            .await;
        
        assert_eq!(entry.version, 2);
    }
}
