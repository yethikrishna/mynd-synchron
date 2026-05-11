# API Documentation

## Base URL

```
http://localhost:8080/api
```

## Authentication

Most endpoints require authentication using one of two methods:

### 1. JWT Token

```
Authorization: Bearer <your-jwt-token>
```

### 2. API Key

```
X-API-Key: <your-api-key>
```

---

## Authentication Endpoints

### POST `/auth/login`

Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "name": "Yethi Krishna"
  },
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": "7d"
}
```

---

### POST `/auth/register`

Register a new user.

**Request Body:**
```json
{
  "name": "Yethi Krishna",
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "user": {
    "id": "user_456",
    "name": "Yethi Krishna",
    "email": "user@example.com",
    "createdAt": "2026-05-11T14:32:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": "7d"
}
```

---

### GET `/auth/me`

Get current user information.

**Response:**
```json
{
  "user": {
    "userId": "user_123",
    "email": "user@example.com",
    "name": "Yethi Krishna"
  }
}
```

---

## Connections Endpoints

### GET `/connections`

List all connections.

**Response:**
```json
{
  "connections": [
    {
      "id": "conn_1",
      "name": "Notion Workspace",
      "app": "Notion",
      "status": "active",
      "lastSync": "2 min ago",
      "createdAt": "2026-04-15"
    }
  ],
  "total": 3
}
```

---

### POST `/connections`

Create a new connection.

**Request Body:**
```json
{
  "name": "My Notion Workspace",
  "app": "Notion",
  "apiKey": "secret_abc123",
  "config": {}
}
```

**Response:** `201 Created`

---

### POST `/connections/:id/test`

Test a connection.

**Response:**
```json
{
  "success": true,
  "message": "Connection test successful",
  "latency": "42ms"
}
```

---

## Sync Endpoints

### GET `/sync`

List all sync jobs.

**Response:**
```json
{
  "jobs": [
    {
      "id": "sync_1",
      "apps": "Notion → Obsidian",
      "status": "completed",
      "startTime": "2026-05-11T14:32:00Z",
      "duration": 2300,
      "items": 156,
      "conflicts": 0
    }
  ],
  "total": 3
}
```

---

### POST `/sync/trigger`

Trigger a new sync operation.

**Request Body:**
```json
{
  "sourceId": "conn_1",
  "targetId": "conn_2",
  "options": {
    "fullSync": false,
    "dryRun": false
  }
}
```

**Response:** `202 Accepted`

---

### GET `/sync/status/overview`

Get sync status overview.

**Response:**
```json
{
  "activeSyncs": 1,
  "queued": 5,
  "completedToday": 42,
  "successRate": 98.7,
  "avgDuration": "2.3s"
}
```

---

## Mappings Endpoints

### GET `/mappings`

List all context mappings.

**Response:**
```json
{
  "mappings": [
    {
      "id": "map_1",
      "source": "Notion",
      "sourceField": "Tasks",
      "target": "Obsidian",
      "targetField": "Todo Notes",
      "direction": "bidirectional"
    }
  ],
  "total": 3
}
```

---

### POST `/mappings/validate`

Validate a mapping configuration.

**Response:**
```json
{
  "valid": true,
  "conflicts": [],
  "suggestions": [
    "Consider adding a transformation rule for date fields",
    "Field types are compatible for automatic mapping"
  ]
}
```

---

## Logs Endpoints

### GET `/logs`

Get sync logs with pagination.

**Query Parameters:**
- `limit` (default: 50)
- `offset` (default: 0)
- `level` (optional: info, warn, error)
- `type` (optional: sync, connection, conflict, error)

**Response:**
```json
{
  "logs": [
    {
      "id": "log_1",
      "type": "sync",
      "app": "Notion",
      "message": "Synchronized 156 items",
      "timestamp": "2026-05-11T14:32:00Z",
      "level": "info"
    }
  ],
  "total": 5,
  "limit": 50,
  "offset": 0
}
```

---

### GET `/logs/stats/summary`

Get log statistics.

**Response:**
```json
{
  "byLevel": {
    "info": 3,
    "warn": 1,
    "error": 1
  },
  "byType": {
    "sync": 2,
    "connection": 1,
    "conflict": 1,
    "error": 1
  },
  "total": 5,
  "lastHour": 5,
  "errorRate": "20.00%"
}
```

---

## API Keys Endpoints

### GET `/api-keys`

List all API keys (masked).

**Response:**
```json
{
  "apiKeys": [
    {
      "id": "key_1",
      "name": "Production API Key",
      "key": "sk_live_••••••••••••••••",
      "created": "2026-04-15",
      "lastUsed": "2 min ago",
      "status": "active",
      "permissions": ["read", "write", "admin"]
    }
  ],
  "total": 3
}
```

---

### POST `/api-keys`

Create a new API key.

**Request Body:**
```json
{
  "name": "New Integration Key",
  "permissions": ["read", "write"]
}
```

**Response:** `201 Created`

---

### POST `/api-keys/:id/revoke`

Revoke an API key.

**Response:**
```json
{
  "success": true,
  "message": "API key revoked"
}
```

---

## WebSocket

### Endpoint: `/ws`

Real-time notifications for sync events.

**Connection:**
```javascript
const ws = new WebSocket('ws://localhost:8080/ws');
```

**Events:**
- `connection_established` - On successful connection
- `sync_started` - When a sync job starts
- `sync_completed` - When a sync job completes
- `sync_failed` - When a sync job fails
- `conflict_detected` - When a conflict is detected

**Example Message:**
```json
{
  "type": "sync_started",
  "jobId": "sync_123",
  "timestamp": "2026-05-11T14:32:00Z"
}
```

---

## Rate Limiting

- **Limit:** 100 requests per minute
- **Headers:**
  - `X-RateLimit-Limit` - Total requests allowed
  - `X-RateLimit-Remaining` - Remaining requests
  - `X-RateLimit-Reset` - Time when limit resets

**Rate Limit Response:** `429 Too Many Requests`
```json
{
  "error": "Too Many Requests",
  "message": "Rate limit exceeded. Please try again later.",
  "statusCode": 429
}
```

---

## Error Responses

### Validation Error: `400 Bad Request`
```json
{
  "error": "Validation Error",
  "message": "Request validation failed",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ],
  "statusCode": 400
}
```

### Unauthorized: `401 Unauthorized`
```json
{
  "error": "Unauthorized",
  "message": "Authentication required",
  "statusCode": 401
}
```

### Not Found: `404 Not Found`
```json
{
  "error": "Not Found",
  "message": "Resource not found",
  "statusCode": 404
}
```

---

## Swagger UI

Interactive API documentation is available at:
```
http://localhost:8080/documentation
```
