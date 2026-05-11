# MYND Synchron

> Cross-Application Context Synchronizer

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Rust](https://img.shields.io/badge/Rust-1.75-orange.svg)](https://www.rust-lang.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-blue.svg)](https://www.docker.com/)

MYND Synchron is an open-source, high-performance context synchronization engine that seamlessly connects your favorite applications. Built with Rust for speed, TypeScript for reliability, and designed for the future of work.

## ✨ Features

- **🔄 Real-time Synchronization** - WebSocket-powered live sync across all connected apps
- **⚡ High Performance** - Rust engine optimized for speed and low latency
- **🔌 12+ Application Integrations** - Notion, Obsidian, Slack, Discord, Gmail, GitHub, and more
- **🧠 Smart Conflict Resolution** - Multiple strategies including automatic and manual resolution
- **🔒 Privacy First** - End-to-end encryption with self-hosting options
- **📊 Comprehensive Dashboard** - Full visibility into sync status, history, and analytics
- **🔑 API Key Management** - Granular permission control for external integrations
- **🐳 Docker Ready** - One-click deployment with docker-compose

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yethikrishna/mynd-synchron.git
cd mynd-synchron

# Copy environment file
cp .env.example .env

# Start all services
docker-compose up -d

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8080
```

## 📚 Documentation

See the [docs/](docs/) directory for detailed documentation:

- [README.md](docs/README.md) - Full project overview
- [INSTALL.md](docs/INSTALL.md) - Detailed installation guide
- [API.md](docs/API.md) - Complete API documentation
- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - System design and technical details
- [CONTRIBUTING.md](docs/CONTRIBUTING.md) - How to contribute
- [CHANGELOG.md](docs/CHANGELOG.md) - Version history

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS |
| Backend | Fastify + TypeScript + WebSockets |
| Engine | Rust + Tokio + Neon (FFI bindings) |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| Proxy | Nginx |
| Deployment | Docker + Docker Compose |

## 📁 Project Structure

```
mynd-synchron/
├── frontend/          # React + TypeScript frontend (12+ pages)
├── backend/           # Fastify + TypeScript backend API
├── engine/            # Rust synchronization engine
├── docker/            # Docker configuration files
├── docs/              # Documentation
├── .github/workflows/ # GitHub Actions CI/CD
└── docker-compose.yml # Full stack orchestration
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](docs/CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Made with ❤️ by the MYND Synchron Team
