# Deployment Guide

## Production Deployment

This guide covers production deployment of MYND SYNCHRON using Docker Compose. For Kubernetes deployment, see the advanced section at the end.

## Prerequisites

- **Server**: Ubuntu 22.04 LTS (recommended)
- **Docker**: 24.0+
- **Docker Compose**: v2+
- **Domain**: Valid domain name with DNS configured
- **SSL**: Let's Encrypt or custom SSL certificate

## Server Setup

### 1. Install Docker

```bash
# Update packages
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker

# Verify installation
docker --version
docker compose version
```

### 2. Clone Repository

```bash
git clone https://github.com/yethikrishna/mynd-synchron.git
cd mynd-synchron
```

### 3. Environment Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit production environment
nano .env
```

**Critical Production Values:**
```env
NODE_ENV=production
JWT_SECRET=your-very-long-random-string-here-min-32-chars
ENCRYPTION_KEY=another-very-long-random-encryption-key
DATABASE_URL=postgresql://mynd:STRONG_PASSWORD_HERE@postgres:5432/mynd_synchron
FRONTEND_URL=https://your-domain.com
CORS_ORIGIN=https://your-domain.com
```

Generate secure secrets:
```bash
# Generate JWT secret
openssl rand -hex 32

# Generate encryption key
openssl rand -hex 32
```

### 4. SSL with Nginx Reverse Proxy

Create `nginx-proxy-compose.yml`:
```yaml
version: '3.8'

services:
  nginx-proxy:
    image: nginxproxy/nginx-proxy
    container_name: nginx-proxy
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - conf:/etc/nginx/conf.d
      - vhost:/etc/nginx/vhost.d
      - html:/usr/share/nginx/html
      - certs:/etc/nginx/certs
      - /var/run/docker.sock:/tmp/docker.sock:ro
    restart: always

  letsencrypt:
    image: nginxproxy/acme-companion
    container_name: nginx-proxy-le
    volumes_from:
      - nginx-proxy
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - acme:/etc/acme.sh
    restart: always

volumes:
  conf:
  vhost:
  html:
  certs:
  acme:
```

### 5. Update docker-compose.yml for Production

Add these environment variables to frontend and backend:

```yaml
services:
  frontend:
    environment:
      - VIRTUAL_HOST=your-domain.com
      - LETSENCRYPT_HOST=your-domain.com
      - LETSENCRYPT_EMAIL=your-email@example.com

  backend:
    environment:
      - VIRTUAL_HOST=api.your-domain.com
      - LETSENCRYPT_HOST=api.your-domain.com
      - LETSENCRYPT_EMAIL=your-email@example.com
```

### 6. Start Production Stack

```bash
# Start reverse proxy first
docker compose -f nginx-proxy-compose.yml up -d

# Wait 30 seconds, then start application
docker compose up -d

# Verify all services are running
docker compose ps
```

## Database Migrations

```bash
# Run Prisma migrations
docker compose exec backend npx prisma migrate deploy

# Generate client
docker compose exec backend npx prisma generate
```

## Health Checks

Verify deployment:

```bash
# Check backend health
curl https://api.your-domain.com/health

# Expected response:
# {"status":"ok","timestamp":"2026-05-11T..."}
```

## Backup Strategy

### Automated Backups

Create backup script `backup.sh`:
```bash
#!/bin/bash
BACKUP_DIR="/opt/backups"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup PostgreSQL
docker compose exec -T postgres pg_dump -U mynd mynd_synchron | gzip > $BACKUP_DIR/mynd_db_$DATE.sql.gz

# Keep only last 7 days
find $BACKUP_DIR -name "mynd_db_*.sql.gz" -mtime +7 -delete
```

Add to crontab:
```bash
# Run daily at 2 AM
0 2 * * * /opt/mynd-synchron/backup.sh
```

## Monitoring

### Docker Health Checks

All containers include health checks:
- **PostgreSQL**: `pg_isready` every 5s
- **Redis**: `redis-cli ping` every 5s
- **Backend**: `/health` endpoint every 30s

### Log Aggregation

View logs:
```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f backend

# Tail last 100 lines
docker compose logs --tail=100 backend
```

## Scaling

### Horizontal Scaling

```bash
# Scale backend instances
docker compose up -d --scale backend=3
```

### Resource Limits

Add to docker-compose.yml:
```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
        reservations:
          cpus: '1'
          memory: 1G
```

## Advanced: Kubernetes Deployment

For enterprise Kubernetes deployment:

1. **Create Namespace**:
```bash
kubectl create namespace mynd-synchron
```

2. **PostgreSQL via Helm**:
```bash
helm install postgres bitnami/postgresql --namespace mynd-synchron
```

3. **Redis via Helm**:
```bash
helm install redis bitnami/redis --namespace mynd-synchron
```

4. **Apply Manifests**:
```bash
kubectl apply -f k8s/ --namespace mynd-synchron
```

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   ```bash
   # Check PostgreSQL logs
   docker compose logs postgres
   
   # Verify DATABASE_URL in .env
   ```

2. **WebSocket Connection Failed**
   ```bash
   # Check CORS_ORIGIN includes frontend domain
   # Verify WebSocket proxy configuration
   ```

3. **JWT Authentication Failed**
   ```bash
   # Verify JWT_SECRET is consistent across restarts
   # Check token expiration (default 24h)
   ```

## Support

For deployment issues:
- Check GitHub Issues: https://github.com/yethikrishna/mynd-synchron/issues
- Review logs: `docker compose logs`
- Verify health endpoints
