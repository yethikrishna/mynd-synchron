<h1 align="center">
  <br>
  MYND Synchron
  <br>
</h1>

<h4 align="center">Cross-Application Context Synchronizer for Autonomous AI Agents — MYND Layer 6 Enterprise Platform</h4>

<p align="center">
  <a href="https://github.com/yethikrishna/mynd-synchron/actions">
    <img src="https://img.shields.io/badge/CI%2FCD-Passing-brightgreen" alt="CI/CD">
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-5.0-blue.svg?logo=typescript" alt="TypeScript">
  </a>
  <a href="https://react.dev/">
    <img src="https://img.shields.io/badge/React-18-61DAFB.svg?logo=react" alt="React">
  </a>
  <a href="https://www.fastify.io/">
    <img src="https://img.shields.io/badge/Fastify-4.x-000000.svg?logo=fastify" alt="Fastify">
  </a>
  <a href="https://www.prisma.io/">
    <img src="https://img.shields.io/badge/Prisma-ORM-2D3748.svg?logo=prisma" alt="Prisma">
  </a>
  <a href="https://docker.com/">
    <img src="https://img.shields.io/badge/Docker-Ready-2496ED.svg?logo=docker" alt="Docker">
  </a>
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT">
  </a>
</p>

<p align="center">
  <a href="#overview">Overview</a> •
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#mynd-ecosystem">MYND Ecosystem</a> •
  <a href="#deployment">Deployment</a>
</p>

<br>

## Overview

**MYND Synchron** is the cross-application context synchronizer for autonomous AI agents, serving as Layer 6 of the MYND Enterprise Platform. It enables AI agents to maintain consistent, real-time synchronized state across multiple applications, browser tabs, IDE instances, and tool environments — eliminating context fragmentation that plagues current AI agent deployments.

Using WebSocket-based real-time communication, Fastify's high-performance backend, and cryptographic state integrity verification, MYND Synchron ensures that every agent has a coherent, unified view of its operational context regardless of how many tools or applications it interacts with simultaneously.

## Features

- **Real-Time Context Sync** - WebSocket-based bidirectional synchronization across all connected agent instances
- **Cross-Application State Management** - Unified context shared across browsers, terminals, IDEs, and APIs
- **Cryptographic Integrity** - crypto-js verification ensures state hasn't been tampered with in transit
- **Multi-Agent Coordination** - Zustand-powered client state for complex multi-agent session management
- **OAuth2 Authentication** - Fastify OAuth2 plugin for secure third-party identity integration
- **JWT Security** - Token-based session management with bcrypt password hashing
- **Redis-Backed Pub/Sub** - ioredis for horizontal scaling of real-time events
- **Static File Serving** - @fastify/static for serving the frontend directly from the API
- **Docker Orchestration** - Multi-container docker-compose with separate frontend/backend networks
- **Vitest Testing** - Full test suite for both frontend and backend
- **Lucide Icons** - Consistent, beautiful icon system across the UI
- **Tailwind Design** - clsx + tailwind-merge for composable, type-safe styling

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, TypeScript, Vite | Reactive dashboard UI |
| **Styling** | Tailwind CSS, clsx, tailwind-merge | Composable utility styling |
| **State Management** | Zustand | Lightweight client-side state |
| **Real-Time** | Socket.IO Client | WebSocket communication |
| **Routing** | React Router DOM | Client-side navigation |
| **HTTP Client** | Axios | REST API calls |
| **Icons** | Lucide React | Consistent icon set |
| **Date Handling** | date-fns | Date formatting and relative time |
| **Backend** | Node.js, Fastify 4, TypeScript | High-performance API server |
| **Real-Time** | @fastify/websocket | WebSocket support |
| **Auth** | @fastify/jwt, @fastify/oauth2 | JWT + OAuth2 authentication |
| **Security** | bcryptjs, crypto-js | Password hashing, state integrity |
| **CORS** | @fastify/cors | Cross-origin resource sharing |
| **ORM** | Prisma | Database access layer |
| **Cache** | Redis (ioredis) | Pub/sub and session storage |
| **Testing** | Vitest | Unit and integration testing |
| **Validation** | Zod | Runtime type validation |

## Architecture

MYND Synchron operates as a real-time context mesh:

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Agent App A │  │  Agent App B │  │  Browser Ext │
│  (IDE/Term)  │  │  (Web/App)   │  │  (MV3)       │
└──────┬───────┘  └──────┬───────┘  └──────┬───────┘
       │  WebSocket      │  WebSocket      │  WebSocket
       └─────────────────┼─────────────────┘
                         │
┌────────────────────────▼───────────────────────────────┐
│            Fastify Backend (Synchron Core)              │
│  WebSocket Hub │ Context Router │ State CRDT Engine    │
│  Auth (JWT/OAuth2) │ Crypto Verification │ Rate Limit  │
└────────────────────────┬───────────────────────────────┘
                         │ Prisma
          ┌──────────────┼──────────────┐
┌─────────▼──────┐  ┌────▼─────┐  ┌─────▼──────┐
│  PostgreSQL    │  │  Redis   │  │  OAuth     │
│  (Context DB)  │  │ (Pub/Sub)│  │  Providers │
└────────────────┘  └──────────┘  └────────────┘
```

## Quick Start

```bash
# Clone the repository
git clone https://github.com/yethikrishna/mynd-synchron.git
cd mynd-synchron

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your database, Redis, and OAuth credentials

# Start development servers
npm run dev

# Frontend: http://localhost:3000
# Backend:  http://localhost:8080

# Run tests
npm test
```

### Docker

```bash
# Start all services
npm run docker:up

# Stop services
npm run docker:down
```

## Project Structure

```
mynd-synchron/
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/   # Sync status, agent panels, context views
│   │   ├── hooks/        # WebSocket hooks, auth hooks
│   │   ├── stores/       # Zustand state stores
│   │   └── App.tsx
│   └── package.json
├── backend/               # Fastify API server
│   ├── src/
│   │   ├── routes/       # REST API routes
│   │   ├── ws/           # WebSocket handlers for sync
│   │   ├── services/     # Context sync engine, CRDT operations
│   │   └── index.ts
│   └── package.json
├── docker-compose.yml
├── ARCHITECTURE.md       # Detailed architecture documentation
├── DEPLOYMENT.md         # Deployment guide
└── package.json
```

## Environment Variables

```bash
# Server
NODE_ENV=development
PORT=8080
FRONTEND_URL=http://localhost:3000

# Security
JWT_SECRET=your-super-secret-jwt-key-here-change-in-prod
BCRYPT_ROUNDS=12

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/mynd_synchron

# Redis
REDIS_URL=redis://localhost:6379

# OAuth2 (optional)
OAUTH_CLIENT_ID=your-client-id
OAUTH_CLIENT_SECRET=your-client-secret
OAUTH_CALLBACK_URL=http://localhost:8080/auth/callback
```

## MYND Ecosystem

MYND Synchron is part of the **MYND AI Agent Platform** — an integrated suite of tools for building, deploying, monitoring, and evolving autonomous AI agents:

| Project | Purpose |
|---------|---------|
| [**mynd-platform**](https://github.com/yethikrishna/mynd-platform) | Core MYND platform: GUI automation, persistent memory, multi-agent orchestration |
| [**mynd-synchron**](https://github.com/yethikrishna/mynd-synchron) | Cross-app context synchronizer (this repo) |
| [**mynd-agent-replay**](https://github.com/yethikrishna/mynd-agent-replay) | Black box flight recorder for AI agent debugging |
| [**mynd-model-arena**](https://github.com/yethikrishna/mynd-model-arena) | LLM evolutionary benchmarking platform |
| [**mynd-plan**](https://github.com/yethikrishna/mynd-plan) | AI product-navigator agent |
| [**mynd-skill-forge**](https://github.com/yethikrishna/mynd-skill-forge) | AI skill creation and management |

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment instructions including Docker Swarm, Kubernetes manifests, and cloud provider configurations.

## Contributing

Contributions welcome. Please read ARCHITECTURE.md before submitting PRs.

## License

MIT License.

---

<p align="center">
  <sub>MYND Layer 6 — Unified context for every agent, across every application.</sub>
</p>

<!--
SEO Keywords: mynd synchron, AI agent context synchronization, cross-app state sync, autonomous agent context, real-time agent coordination, Fastify WebSocket AI, multi-agent state management, AI agent platform, MYND ecosystem, context mesh, agent session sync
-->
