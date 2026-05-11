//! Conflict resolution module for MYND Synchron
//!
//! Provides multiple strategies for resolving synchronization conflicts
//! between different data sources.

use std::collections::HashMap;
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use chrono::{DateTime, Utc};
use tracing::{info, warn};
use super::{SyncContext, SyncError, Result};

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
pub enum ResolutionStrategy {
    /// Latest change wins based on timestamp
    LatestWins,
    /// Source always wins over target
    SourcePriority,
    /// Target always wins over source
    TargetPriority,
    /// Manual resolution required
    Manual,
    /// Merge fields intelligently
    Merge,
    /// Custom resolution based on rules
    Custom,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Conflict {
    pub id: Uuid,
    pub field: String,
    pub source_value: serde_json::Value,
    pub target_value: serde_json::Value,
    pub source_timestamp: DateTime<Utc>,
    pub target_timestamp: DateTime<Utc>,
    pub resolved: bool,
    pub resolution: Option<serde_json::Value>,
}

impl Conflict {
    pub fn new(
        field: String,
        source_value: serde_json::Value,
        target_value: serde_json::Value,
    ) -> Self {
        Self {
            id: Uuid::new_v4(),
            field,
            source_value,
            target_value,
            source_timestamp: Utc::now(),
            target_timestamp: Utc::now(),
            resolved: false,
            resolution: None,
        }
    }
}

#[derive(Debug, Clone)]
pub struct ConflictResolver {
    strategy: ResolutionStrategy,
    custom_rules: Vec<Box<dyn Fn(&Conflict) -> Option<serde_json::Value> + Send + Sync>>,
}

impl ConflictResolver {
    pub fn new() -> Self {
        Self {
            strategy: ResolutionStrategy::LatestWins,
            custom_rules: Vec::new(),
        }
    }

    pub fn with_strategy(strategy: ResolutionStrategy) -> Self {
        Self {
            strategy,
            custom_rules: Vec::new(),
        }
    }

    pub fn set_strategy(&mut self, strategy: ResolutionStrategy) {
        self.strategy = strategy;
    }

    pub fn add_custom_rule<F>(&mut self, rule: F)
    where
        F: Fn(&Conflict) -> Option<serde_json::Value> + Send + Sync + 'static,
    {
        self.custom_rules.push(Box::new(rule));
    }

    pub async fn resolve(
        &self,
        context: &mut SyncContext,
        conflicts: Vec<Conflict>,
    ) -> Result<SyncContext> {
        info!(
            "Resolving {} conflicts using {:?} strategy",
            conflicts.len(),
            self.strategy
        );

        let mut resolved_count = 0;

        for mut conflict in conflicts {
            let resolution = self.resolve_single(&conflict)?;
            
            if let Some(value) = resolution {
                conflict.resolved = true;
                conflict.resolution = Some(value.clone());
                context.data.insert(conflict.field.clone(), value);
                resolved_count += 1;
            }
        }

        if resolved_count < conflicts.len() {
            let unresolved = conflicts.len() - resolved_count;
            warn!("{} conflicts remain unresolved", unresolved);
            
            if self.strategy == ResolutionStrategy::Manual {
                return Err(SyncError::ConflictResolutionFailed(
                    format!("{} conflicts require manual resolution", unresolved)
                ));
            }
        }

        info!("Resolved {}/{} conflicts", resolved_count, conflicts.len());
        Ok(context.clone())
    }

    fn resolve_single(&self, conflict: &Conflict) -> Result<Option<serde_json::Value>> {
        // Try custom rules first
        for rule in &self.custom_rules {
            if let Some(result) = rule(conflict) {
                return Ok(Some(result));
            }
        }

        // Apply strategy
        match self.strategy {
            ResolutionStrategy::LatestWins => {
                if conflict.source_timestamp >= conflict.target_timestamp {
                    Ok(Some(conflict.source_value.clone()))
                } else {
                    Ok(Some(conflict.target_value.clone()))
                }
            }
            ResolutionStrategy::SourcePriority => {
                Ok(Some(conflict.source_value.clone()))
            }
            ResolutionStrategy::TargetPriority => {
                Ok(Some(conflict.target_value.clone()))
            }
            ResolutionStrategy::Manual => {
                Ok(None)
            }
            ResolutionStrategy::Merge => {
                self.merge_values(&conflict.source_value, &conflict.target_value)
            }
            ResolutionStrategy::Custom => {
                // Custom rules should have handled this
                Ok(None)
            }
        }
    }

    fn merge_values(
        &self,
        a: &serde_json::Value,
        b: &serde_json::Value,
    ) -> Result<Option<serde_json::Value>> {
        match (a, b) {
            (serde_json::Value::Object(a_obj), serde_json::Value::Object(b_obj)) => {
                let mut merged = serde_json::Map::new();
                
                // Merge all keys from both objects
                for (key, value) in a_obj {
                    merged.insert(key.clone(), value.clone());
                }
                for (key, value) in b_obj {
                    if !merged.contains_key(key) {
                        merged.insert(key.clone(), value.clone());
                    }
                }
                
                Ok(Some(serde_json::Value::Object(merged)))
            }
            (serde_json::Value::Array(a_arr), serde_json::Value::Array(b_arr)) => {
                // Concatenate arrays and deduplicate
                let mut merged = Vec::new();
                for item in a_arr {
                    merged.push(item.clone());
                }
                for item in b_arr {
                    if !merged.contains(item) {
                        merged.push(item.clone());
                    }
                }
                Ok(Some(serde_json::Value::Array(merged)))
            }
            _ => {
                // For primitive types, use latest wins
                Ok(Some(a.clone()))
            }
        }
    }

    pub fn detect_conflicts(
        &self,
        source_data: &HashMap<String, serde_json::Value>,
        target_data: &HashMap<String, serde_json::Value>,
    ) -> Vec<Conflict> {
        let mut conflicts = Vec::new();

        for (key, source_value) in source_data {
            if let Some(target_value) = target_data.get(key) {
                if source_value != target_value {
                    conflicts.push(Conflict::new(
                        key.clone(),
                        source_value.clone(),
                        target_value.clone(),
                    ));
                }
            }
        }

        conflicts
    }
}

impl Default for ConflictResolver {
    fn default() -> Self {
        Self::new()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_conflict_creation() {
        let conflict = Conflict::new(
            "title".into(),
            serde_json::json!("Source Title"),
            serde_json::json!("Target Title"),
        );
        assert_eq!(conflict.field, "title");
        assert!(!conflict.resolved);
    }

    #[test]
    fn test_resolver_creation() {
        let resolver = ConflictResolver::new();
        assert!(matches!(resolver.strategy, ResolutionStrategy::LatestWins));
    }
}
