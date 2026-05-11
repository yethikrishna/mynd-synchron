# System Architecture

## Overview

MYND SYNCHRON follows a modern microservices-inspired architecture with clear separation of concerns between frontend, backend, and data layers. The system is designed for scalability, security, and real-time performance.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                           Client Layer                              │
├─────────────────────────────────────────────────────────────────────┤
│  React 18 + TypeScript + Tailwind CSS                               │
│  ┌─────────────┐  ┌─────────────┐  ┌────────────────────────────┐  │
│  │  Zustand    │  │  React      │  │  Socket.io Client          │  │
│  │  Stores     │  │  Router     │  │  (WebSocket)               │  │
│  └─────────────┘  └─────────────┘  └────────────────────────────┘  │
└───────────────────────────────────┬─────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        API Gateway Layer                            │
├─────────────────────────────────────────────────────────────────────┤
│  Fastify Server                                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌────────────────────────────┐  │
│  │  CORS       │  │  JWT Auth   │  │  WebSocket Server         │  │
│  └─────────────┘  └─────────────┘  └────────────────────────────┘  │
└───────────────────────────────────┬─────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        Service Layer                                │
├─────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌────────────────────────────┐  │
│  │  Auth       │  │  Channels   │  │  Sync Engine               │  │
│  │  Service    │  │  Service    │  │  (Conflict Resolution)     │  │
│  └─────────────┘  └─────────────┘  └────────────────────────────┘  │
│  ┌─────────────┐  ┌─────────────┐  ┌────────────────────────────┐  │
│  │  Agents     │  │  Conflicts  │  │  Team Management           │  │
│  │  Service    │  │  Service    │  │  Service                  │  │
│  └─────────────┘  └─────────────┘  └────────────────────────────┘  │
└───────────────────────────────────┬─────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        Data Layer                                   │
├─────────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────┐        ┌────────────────────────────┐     │
│  │  PostgreSQL         │        │  Redis                    │     │
│  │  (Primary DB)       │        │  (Caching / Pub/Sub)       │     │
│  └─────────────────────┘        └────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. Sync Engine

The heart of MYND SYNCHRON is the Sync Engine, responsible for:

- **Context Encryption**: AES-256 end-to-end encryption for all sync data
- **Hash Verification**: SHA-256 integrity checking
- **Conflict Detection**: Deep recursive comparison of context objects
- **Conflict Resolution**: Three resolution strategies:
  - `source` - Accept source value
  - `target` - Accept target value  
  - `merge` - Intelligent merge (arrays deduplicated, objects merged)
- **Severity Calculation**: Dynamic severity based on data type differences

### 2. Authentication System

- **JWT Tokens**: Stateless authentication with signed tokens
- **OAuth2 Integration**: Google and GitHub social login
- **Role-Based Access**: Owner, Admin, and Member roles
- **API Key Management**: Programmable access with key rotation

### 3. Real-Time Communication

- **WebSocket Connections**: Persistent bidirectional communication
- **Pub/Sub Pattern**: Redis-backed message broadcasting
- **Automatic Reconnection**: Client-side reconnection logic
- **Presence Detection**: Agent online/offline status tracking

## Data Model

### Core Entities

| Entity | Description |
|--------|-------------|
| **User** | System user with authentication credentials |
| **Channel** | Sync channel grouping multiple applications |
| **Agent** | Connected AI agent (LLM, Code Assistant, etc.) |
| **Conflict** | Detected context discrepancy with resolution |
| **TeamMember** | Collaborative team member with roles |
| **SyncLog** | Audit trail of all synchronization events |

## Security Architecture

### Defense in Depth

1. **Transport Layer**: TLS 1.3 for all communications
2. **Authentication**: JWT with short expiry + refresh tokens
3. **Authorization**: RBAC with granular permission checks
4. **Data Encryption**: AES-256 for sync data at rest
5. **Input Validation**: Zod schema validation on all endpoints
6. **Rate Limiting**: Redis-backed request throttling

## Scalability Considerations

### Horizontal Scaling

- **Stateless Backend**: Any instance can handle any request
- **Redis Cluster**: For distributed caching and pub/sub
- **Database Read Replicas**: Scale read operations
- **Connection Pooling**: Prisma connection management

### Performance Optimizations

- **WebSocket Compression**: Per-message deflate
- **Batched Sync Operations**: Reduce round-trips
- **Incremental Updates**: Only sync changed fields
- **CDN Caching**: Static frontend assets
