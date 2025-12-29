# Database & Docker Management

Complete guide for managing PostgreSQL database and Docker containers in this project.

## 🗄️ PostgreSQL Database Management

This project uses PostgreSQL as the primary database. Docker Compose is used to manage the database lifecycle.

### Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)

### Database Commands

```bash
# Start PostgreSQL container
npm run db:up

# Stop PostgreSQL container
npm run db:down

# View database logs
npm run db:logs

# Reset database (stop, remove, and start fresh)
npm run db:reset
```

### Database Configuration

The PostgreSQL instance runs with the following default configuration:

- **Host**: localhost
- **Port**: 5432
- **Database**: orders
- **Username**: postgres
- **Password**: postgres

Configuration can be modified in `docker-compose.yml`.

### Connection String

```
postgresql://postgres:postgres@localhost:5432/orders
```

### Database Migrations

```bash
# Run migrations
npm run migrate

# Rollback last migration
npm run migrate:rollback

# Create new migration
npm run migrate:create <migration-name>
```

### Connecting to Database

**Using psql CLI:**

```bash
docker exec -it clean-architecture-ai-postgres-1 psql -U postgres -d orders
```

**Using database clients:**

- DBeaver
- pgAdmin
- DataGrip
- VS Code PostgreSQL extension
- Azure Data Studio

### Checking Database Data

**List all tables:**
```bash
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "\dt"
```

**Check if tables have data:**
```bash
# Count rows in orders table
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT COUNT(*) FROM orders;"

# Count rows in order_items table
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT COUNT(*) FROM order_items;"

# Count rows in domain_events table
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT COUNT(*) FROM domain_events;"
```

**View actual data:**
```bash
# View all orders
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT * FROM orders;"

# View all order items
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT * FROM order_items;"

# View recent domain events
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT * FROM domain_events ORDER BY created_at DESC LIMIT 10;"
```

**Check table structure:**
```bash
# Describe orders table
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "\d orders"

# Describe all tables
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "\d+"
```

### Troubleshooting

**Port already in use:**

```bash
# Windows - Check what's using port 5432
netstat -ano | findstr :5432

# Stop the conflicting process or change the port in docker-compose.yml
# To change port, edit docker-compose.yml:
# ports:
#   - "5433:5432"  # Use 5433 on host, 5432 in container
```

**Container won't start:**

```bash
# View detailed logs
docker logs clean-architecture-ai-postgres-1

# Remove existing container and volumes
docker-compose down -v
npm run db:up
```

**Permission errors:**

```bash
# On Windows, ensure Docker Desktop is running with proper permissions
# On Linux, you may need to add your user to the docker group:
sudo usermod -aG docker $USER
```

**Data persistence issues:**

```bash
# Check volume status
docker volume ls
docker volume inspect clean-architecture-ai_postgres-data

# If volume is corrupted, remove and recreate
docker-compose down -v
npm run db:up
npm run db:migrate
```

---

## 🐳 Docker Management

This project uses Docker and Docker Compose for containerization. Here are the essential commands for managing Docker resources.

### Docker Compose Commands

```bash
# Start all services defined in docker-compose.yml
docker-compose up -d

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# View logs from all services
docker-compose logs -f

# View logs from specific service
docker-compose logs -f postgres

# Restart all services
docker-compose restart

# Rebuild and start services
docker-compose up -d --build

# Check service status
docker-compose ps

# Stop specific service
docker-compose stop postgres

# Start specific service
docker-compose start postgres
```

### Docker Container Management

```bash
# List all running containers
docker ps

# List all containers (including stopped)
docker ps -a

# Stop a specific container
docker stop <container-name-or-id>

# Start a stopped container
docker start <container-name-or-id>

# Restart a container
docker restart <container-name-or-id>

# Remove a container
docker rm <container-name-or-id>

# Remove all stopped containers
docker container prune

# Force remove a running container
docker rm -f <container-name-or-id>

# View container resource usage
docker stats <container-name-or-id>
```

### Docker Image Management

```bash
# List all images
docker images

# Remove an image
docker rmi <image-name-or-id>

# Remove unused images
docker image prune

# Remove all unused images (not just dangling)
docker image prune -a

# Pull an image from Docker Hub
docker pull <image-name>:<tag>

# Build image from Dockerfile
docker build -t <image-name>:<tag> .

# Tag an image
docker tag <source-image> <target-image>:<tag>

# Push image to registry
docker push <image-name>:<tag>
```

### Docker Volume Management

```bash
# List all volumes
docker volume ls

# Remove a specific volume
docker volume rm <volume-name>

# Remove all unused volumes
docker volume prune

# Inspect a volume
docker volume inspect <volume-name>

# Create a volume
docker volume create <volume-name>

# Backup a volume
docker run --rm -v <volume-name>:/data -v $(pwd):/backup busybox tar czf /backup/backup.tar.gz /data

# Restore a volume
docker run --rm -v <volume-name>:/data -v $(pwd):/backup busybox tar xzf /backup/backup.tar.gz -C /
```

### Docker System Commands

```bash
# View Docker disk usage
docker system df

# Remove all unused data (containers, networks, images, volumes)
docker system prune -a --volumes

# View detailed container information
docker inspect <container-name-or-id>

# Execute command in running container
docker exec -it <container-name> <command>

# View container logs
docker logs <container-name>

# Follow container logs in real-time
docker logs -f <container-name>

# View last N lines of logs
docker logs --tail 100 <container-name>

# Copy files from container to host
docker cp <container-name>:/path/to/file /host/path

# Copy files from host to container
docker cp /host/path <container-name>:/path/to/destination
```

### Docker Network Management

```bash
# List all networks
docker network ls

# Create a network
docker network create <network-name>

# Remove a network
docker network rm <network-name>

# Inspect network details
docker network inspect <network-name>

# Connect container to network
docker network connect <network-name> <container-name>

# Disconnect container from network
docker network disconnect <network-name> <container-name>

# Remove unused networks
docker network prune
```

### Docker Health Checks

```bash
# Check if Docker daemon is running
docker info

# View Docker version
docker --version
docker-compose --version

# Check container health status
docker inspect --format='{{.State.Health.Status}}' <container-name>

# View all health check results
docker inspect --format='{{json .State.Health}}' <container-name>
```

### Useful Docker Tips

**Check if Docker is running:**

```bash
docker info
```

**View resource usage:**

```bash
docker stats

# For specific container
docker stats clean-architecture-ai-postgres-1
```

**Clean up everything (use with caution):**

```bash
# Remove all stopped containers, unused networks, dangling images
docker system prune

# Remove EVERYTHING including volumes (⚠️ DATA LOSS)
docker system prune -a --volumes -f
```

**Enter a running container's shell:**

```bash
# For containers with bash
docker exec -it <container-name> /bin/bash

# For containers with sh only (Alpine Linux)
docker exec -it <container-name> /bin/sh

# For PostgreSQL container
docker exec -it clean-architecture-ai-postgres-1 /bin/bash
```

**View container environment variables:**

```bash
docker exec <container-name> env
```

**Monitor container in real-time:**

```bash
# Resource usage
docker stats --no-stream <container-name>

# Process list inside container
docker top <container-name>
```

---

## 🔧 Quick Reference

### Common Workflows

**Starting fresh:**

```bash
npm run db:reset
npm run db:migrate
```

**Checking database status:**

```bash
docker ps | grep postgres
docker logs clean-architecture-ai-postgres-1
```

**Connecting to database:**

```bash
# Via psql
docker exec -it clean-architecture-ai-postgres-1 psql -U postgres -d orders

# Via connection string
postgresql://postgres:postgres@localhost:5432/orders
```

**Checking data in tables:**

```bash
# Quick check - count rows in all tables
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT 'orders' AS table_name, COUNT(*) FROM orders UNION ALL SELECT 'order_items', COUNT(*) FROM order_items UNION ALL SELECT 'domain_events', COUNT(*) FROM domain_events;"

# View recent orders with items
docker exec clean-architecture-ai-postgres-1 psql -U postgres -d orders -c "SELECT o.id, o.customer_id, o.status, o.total_amount, o.created_at, COUNT(oi.id) AS item_count FROM orders o LEFT JOIN order_items oi ON o.id = oi.order_id GROUP BY o.id ORDER BY o.created_at DESC LIMIT 10;"
```

**Complete cleanup:**

```bash
bash
# Stop everything
docker-compose down -v

# Clean Docker
docker system prune -a --volumes

# Restart fresh
npm run db:up
npm run db:migrate
```

### Troubleshooting Checklist

1. ✅ Is Docker Desktop running?
2. ✅ Is the port available? (`netstat -ano | findstr :5432`)
3. ✅ Are containers running? (`docker ps`)
4. ✅ Are there any errors in logs? (`npm run db:logs` or `docker logs clean-architecture-ai-postgres-1`)
5. ✅ Is the volume healthy? (`docker volume inspect clean-architecture-ai_postgres-data`)
6. ✅ Can you connect to the database? (`docker exec -it clean-architecture-ai-postgres-1 psql -U postgres -d orders`)

---

### Useful npm Scripts

The following scripts are already configured in `package.json`:

```json
{
  "scripts": {
    "db:up": "docker compose up -d postgres",
    "db:down": "docker compose down",
    "db:migrate": "tsx scripts/migrate.ts",
    "worker:outbox": "tsx src/infrastructure/messaging/outbox-dispatcher.ts"
  }
}
```

**Quick commands:**

```bash
# Start database
npm run db:up

# Stop database
npm run db:down

# Run migrations
npm run db:migrate

# Start outbox worker
npm run worker:outbox
```

---

[← Back to Main README](README.md)