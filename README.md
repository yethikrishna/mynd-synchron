# MYND SYNCHRON

> Cross-Application Context Synchronizer for autonomous agents (MYND Layer 6 Enterprise Platform)

[![CI/CD Pipeline](https://github.com/yethikrishna/mynd-synchron/actions/workflows/ci.yml/badge.svg)](https://github.com/yethikrishna/mynd-synchron/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)

## Overview

MYND SYNCHRON is an enterprise-grade context synchronization platform that enables seamless context sharing and conflict resolution across multiple AI agents and applications. It provides real-time synchronization with end-to-end encryption, intelligent conflict detection, and automated resolution strategies.

## Key Features

- 🔄 **Real-time Context Sync** - WebSocket-powered live synchronization across all connected agents
- 🔐 **End-to-End Encryption** - AES-256 encryption for all synchronized context data
- ⚡ **Intelligent Conflict Resolution** - Automated detection and resolution with source/target/merge strategies
- 🤖 **Multi-Agent Support** - Connect and manage unlimited AI agents from any platform
- 👥 **Team Collaboration** - Enterprise team management with role-based access control
- 📊 **Comprehensive Dashboard** - Real-time monitoring of sync status and conflicts
- 🔌 **RESTful API** - Full API access for custom integrations
- 🐳 **Docker Ready** - Production-ready containerized deployment

## Tech Stack

### Frontend
- **React 18** + **TypeScript** - Modern type-safe frontend
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Professional blue/gray design system
- **Zustand** - Lightweight state management
- **React Router v6** - Client-side routing
- **Socket.io Client** - Real-time WebSocket communication
- **Lucide React** - Beautiful icon system

### Backend
- **Fastify** - High-performance Node.js web framework
- **TypeScript** - Type-safe server development
- **Prisma ORM** - Modern database access
- **JWT + OAuth2** - Secure authentication (Google/GitHub)
- **WebSocket** - Real-time communication
- **PostgreSQL** - Production database
- **Redis** - Caching and pub/sub

## Quick Start

### Prerequisites
- Node.js 20+
- Docker & Docker Compose (optional)
- PostgreSQL 15+
- Redis 7+

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/yethikrishna/mynd-synchron.git
cd mynd-synchron
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start databases (Docker)**
```bash
docker-compose up -d postgres redis
```

5. **Run development servers**
```bash
# Frontend (http://localhost:5173)
cd frontend && npm run dev

# Backend (http://localhost:8080)
cd backend && npm run dev
```

### Docker Deployment

```bash
# Full stack deployment
docker-compose up -d

# Services:
# - Frontend: http://localhost:3000
# - Backend: http://localhost:8080
# - PostgreSQL: localhost:5432
# - Redis: localhost:6379
```

## Project Structure

```
mynd-synchron/
├── frontend/                 # React 18 + TypeScript application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # 12 application pages
│   │   ├── stores/          # Zustand state management
│   │   └── lib/             # API and WebSocket clients
│   └── Dockerfile
├── backend/                  # Fastify + TypeScript server
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── sync-engine/     # Core sync and conflict logic
│   │   ├── plugins/         # Fastify plugins
│   │   └── utils/           # Utility functions
│   ├── prisma/              # Database schema
│   └── Dockerfile
├── .github/workflows/        # CI/CD configuration
├── docker-compose.yml        # Full stack orchestration
└── README.md
```

## Documentation

- [Architecture Guide](./ARCHITECTURE.md) - System design and components
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment instructions
- [API Documentation](http://localhost:8080/api-docs) - Interactive API docs

## License

MIT License - see [LICENSE](LICENSE) for details.
