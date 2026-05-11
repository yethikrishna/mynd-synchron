//! Serialization module for MYND Synchron
//!
//! Provides high-performance serialization/deserialization for sync contexts
//! using multiple formats (JSON, Bincode, MessagePack).

use serde::{de::DeserializeOwned, Deserialize, Serialize};
use std::collections::HashMap;
use super::{SyncContext, SyncError, Result};

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
pub enum SerializationFormat {
    Json,
    Bincode,
    MessagePack,
    Cbor,
}

pub struct Serializer {
    format: SerializationFormat,
    pretty: bool,
}

impl Serializer {
    pub fn new(format: SerializationFormat) -> Self {
        Self { format, pretty: false }
    }

    pub fn json() -> Self {
        Self::new(SerializationFormat::Json)
    }

    pub fn bincode() -> Self {
        Self::new(SerializationFormat::Bincode)
    }

    pub fn with_pretty(mut self, pretty: bool) -> Self {
        self.pretty = pretty;
        self
    }

    pub fn serialize<T: Serialize>(&self, value: &T) -> Result<Vec<u8>> {
        match self.format {
            SerializationFormat::Json => {
                if self.pretty {
                    serde_json::to_vec_pretty(value)
                } else {
                    serde_json::to_vec(value)
                }
                .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
            SerializationFormat::Bincode => {
                bincode::serialize(value)
                    .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
            SerializationFormat::MessagePack => {
                rmp_serde::to_vec(value)
                    .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
            SerializationFormat::Cbor => {
                serde_cbor::to_vec(value)
                    .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
        }
    }

    pub fn deserialize<T: DeserializeOwned>(&self, bytes: &[u8]) -> Result<T> {
        match self.format {
            SerializationFormat::Json => {
                serde_json::from_slice(bytes)
                    .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
            SerializationFormat::Bincode => {
                bincode::deserialize(bytes)
                    .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
            SerializationFormat::MessagePack => {
                rmp_serde::from_slice(bytes)
                    .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
            SerializationFormat::Cbor => {
                serde_cbor::from_slice(bytes)
                    .map_err(|e| SyncError::SerializationError(e.to_string()))
            }
        }
    }

    pub fn serialize_to_string<T: Serialize>(&self, value: &T) -> Result<String> {
        let bytes = self.serialize(value)?;
        String::from_utf8(bytes)
            .map_err(|e| SyncError::SerializationError(format!("Invalid UTF-8: {}", e)))
    }
}

impl Default for Serializer {
    fn default() -> Self {
        Self::json()
    }
}

/// Compression utilities for sync data
pub mod compression {
    use super::*;
    use flate2::{Compression, write::GzEncoder, read::GzDecoder};
    use std::io::Write;

    pub fn compress(data: &[u8]) -> Result<Vec<u8>> {
        let mut encoder = GzEncoder::new(Vec::new(), Compression::best());
        encoder
            .write_all(data)
            .map_err(|e| SyncError::SerializationError(e.to_string()))?;
        encoder
            .finish()
            .map_err(|e| SyncError::SerializationError(e.to_string()))
    }

    pub fn decompress(data: &[u8]) -> Result<Vec<u8>> {
        use std::io::Read;
        let mut decoder = GzDecoder::new(data);
        let mut result = Vec::new();
        decoder
            .read_to_end(&mut result)
            .map_err(|e| SyncError::SerializationError(e.to_string()))?;
        Ok(result)
    }
}

/// Batch serialization for multiple contexts
pub struct BatchSerializer {
    serializer: Serializer,
}

impl BatchSerializer {
    pub fn new(serializer: Serializer) -> Self {
        Self { serializer }
    }

    pub fn serialize_batch(&self, contexts: &[SyncContext]) -> Result<Vec<u8>> {
        #[derive(Serialize, Deserialize)]
        struct Batch<'a> {
            count: usize,
            contexts: &'a [SyncContext],
        }

        let batch = Batch {
            count: contexts.len(),
            contexts,
        };

        self.serializer.serialize(&batch)
    }

    pub fn deserialize_batch(&self, bytes: &[u8]) -> Result<Vec<SyncContext>> {
        #[derive(Serialize, Deserialize)]
        struct Batch {
            count: usize,
            contexts: Vec<SyncContext>,
        }

        let batch: Batch = self.serializer.deserialize(bytes)?;
        Ok(batch.contexts)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_json_serialization() {
        let serializer = Serializer::json();
        let ctx = SyncContext::new("Test".into(), "Target".into());
        
        let bytes = serializer.serialize(&ctx).unwrap();
        let deserialized: SyncContext = serializer.deserialize(&bytes).unwrap();
        
        assert_eq!(deserialized.source, ctx.source);
        assert_eq!(deserialized.target, ctx.target);
    }

    #[test]
    fn test_bincode_serialization() {
        let serializer = Serializer::bincode();
        let ctx = SyncContext::new("Test".into(), "Target".into());
        
        let bytes = serializer.serialize(&ctx).unwrap();
        let deserialized: SyncContext = serializer.deserialize(&bytes).unwrap();
        
        assert_eq!(deserialized.source, ctx.source);
        assert_eq!(deserialized.target, ctx.target);
    }

    #[test]
    fn test_compression() {
        let data = b"Hello, World! This is a test string for compression.";
        let compressed = compression::compress(data).unwrap();
        let decompressed = compression::decompress(&compressed).unwrap();
        
        assert_eq!(data.to_vec(), decompressed);
    }
}
