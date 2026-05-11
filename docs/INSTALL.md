# Installation Guide

This guide provides detailed instructions for installing MYND Synchron.

## 📋 Prerequisites

### Required
- **Node.js** 20.x or higher
- **npm** 9.x or higher
- **Rust** 1.75 or higher
- **PostgreSQL** 14.x or higher
- **Redis** 7.x or higher

### Optional
- **Docker** 24.x or higher
- **Docker Compose** 2.x or higher

---

## 🐳 Option 1: Docker Installation (Recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yethikrishna/mynd-synchron.git
cd mynd-synchron
```

### Step 2: Configure Environment

```bash
# Copy the example environment file
cp .env.example .env

# Edit the environment file
# Set JWT_SECRET to a secure random string
# Configure database credentials if needed
# Add your application API keys
```

Generate a secure JWT secret:
```bash
openssl rand -hex 32
```

### Step 3: Start Services

```bash
# Start all services in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Check service status
docker-compose ps
```

### Step 4: Verify Installation

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/health
- API Documentation: http://localhost:8080/documentation

---

## 💻 Option 2: Manual Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/yethikrishna/mynd-synchron.git
cd mynd-synchron
```

### Step 2: Set Up Database

#### PostgreSQL

```bash
# Create database
createdb mynd_synchron

# Create user (optional)
createuser mynd --pwprompt
```

#### Redis

```bash
# Start Redis server
redis-server
```

### Step 3: Configure Environment

```bash
cp .env.example .env
# Edit .env with your database credentials and configuration
```

### Step 4: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 5: Install Backend Dependencies

```bash
cd ../backend
npm install
```

### Step 6: Build Rust Engine

```bash
cd ../engine
cargo build --release
```

### Step 7: Start Services

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Backend port | `8080` |
| `JWT_SECRET` | JWT signing key | **required** |
| `CORS_ORIGIN` | Allowed CORS origins | `http://localhost:3000` |
| `DATABASE_URL` | PostgreSQL connection URL | **required** |
| `REDIS_URL` | Redis connection URL | `redis://localhost:6379` |

### Application Credentials

To enable application integrations, you need to obtain API credentials:

#### Notion
1. Go to [Notion Developers](https://developers.notion.com/)
2. Create a new integration
3. Copy Client ID and Client Secret

#### Slack
1. Go to [Slack API](https://api.slack.com/apps)
2. Create a new app
3. Copy Client ID, Client Secret, and Signing Secret

#### Discord
1. Go to [Discord Developers](https://discord.com/developers/applications)
2. Create a new application
3. Copy Client ID and Client Secret

---

## ✅ Verification

### Health Check

```bash
# Check backend health
curl http://localhost:8080/health

# Expected response:
# {
#   "status": "ok",
#   "timestamp": "...",
#   "service": "mynd-synchron-api",
#   "version": "1.0.0"
# }
```

### Run Tests

```bash
# Backend tests
cd backend
npm test

# Rust engine tests
cd engine
cargo test
```

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find and kill process using port
lsof -i :8080
kill -9 <PID>
```

### Database Connection Issues

1. Verify PostgreSQL is running:
   ```bash
   pg_isready
   ```

2. Check connection string format:
   ```
   postgresql://user:password@host:port/database
   ```

### Rust Build Errors

```bash
# Update Rust toolchain
rustup update

# Clean and rebuild
cargo clean
cargo build --release
```

---

## 🚀 Production Deployment

For production deployment, consider:

1. Use Docker Compose with production settings
2. Set up SSL/TLS certificates
3. Configure reverse proxy (Nginx)
4. Set up database backups
5. Enable monitoring and logging
6. Configure firewall rules

See [ARCHITECTURE.md](ARCHITECTURE.md) for production considerations.

---

## ❓ Need Help?

- Check the [README](README.md) for general information
- Review [API.md](API.md) for API documentation
- Open an [issue](https://github.com/yethikrishna/mynd-synchron/issues) on GitHub
