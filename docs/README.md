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

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        MYND Synchron                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐      ┌──────────────┐      ┌──────────┐  │
│  │   Frontend   │◄────►│   Backend    │◄────►│   Rust   │  │
│  │  React + TS  │      │ Fastify + TS │      │  Engine  │  │
│  └──────────────┘      └──────────────┘      └──────────┘  │
│         │                      │                      │     │
│         │                      ▼                      │     │
│         │              ┌──────────────┐               │     │
│         │              │  WebSockets  │               │     │
│         │              └──────────────┘               │     │
│         │                      │                      │     │
│         ▼                      ▼                      ▼     │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    Application Integrations             ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Rust 1.75+
- Docker & Docker Compose (optional)

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/yethikrishna/mynd-synchron.git
cd mynd-synchron

# Copy environment file
cp .env.example .env
# Edit .env with your configuration

# Start all services
docker-compose up -d

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8080
# Documentation: http://localhost:8080/documentation
```

### Option 2: Manual Installation

See [INSTALL.md](INSTALL.md) for detailed manual installation instructions.

## 📁 Project Structure

```
mynd-synchron/
├── frontend/          # React + TypeScript frontend
│   ├── src/
│   │   ├── pages/     # 12+ application pages
│   │   ├── components/
│   │   └── ...
│   └── package.json
├── backend/           # Fastify + TypeScript backend
│   ├── src/
│   │   ├── routes/    # API endpoints
│   │   ├── middleware/
│   │   └── server.ts
│   └── package.json
├── engine/            # Rust synchronization engine
│   ├── src/
│   │   ├── lib.rs
│   │   ├── conflict_resolution.rs
│   │   ├── state_manager.rs
│   │   ├── serialization.rs
│   │   └── ffi.rs
│   └── Cargo.toml
├── docker/            # Docker configuration
├── docs/              # Documentation
└── docker-compose.yml
```

## 📚 Documentation

- [Installation Guide](INSTALL.md) - Detailed installation instructions
- [API Documentation](API.md) - Complete API reference
- [Architecture](ARCHITECTURE.md) - System design and technical details
- [Contributing Guide](CONTRIBUTING.md) - How to contribute to the project
- [Changelog](CHANGELOG.md) - Version history and changes

## 🛠️ Development

```bash
# Frontend development
cd frontend
npm install
npm run dev

# Backend development
cd backend
npm install
npm run dev

# Rust engine
cd engine
cargo build --release
cargo test
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💬 Community

- [GitHub Issues](https://github.com/yethikrishna/mynd-synchron/issues) - Bug reports and feature requests
- [Discussions](https://github.com/yethikrishna/mynd-synchron/discussions) - Community discussions

## ⭐ Show your support

Give a ⭐️ if this project helped you!

---

Made with ❤️ by the MYND Synchron Team
