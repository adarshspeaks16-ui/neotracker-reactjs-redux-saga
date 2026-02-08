# Docker Setup for NEOTracker

This guide explains how to run the NEOTracker React application using Docker.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)

## Quick Start

### Production Build

```bash
# Build and run the production container
docker-compose up neotracker-app

# Access the application at http://localhost:3000
```

### Development Environment

```bash
# Run with hot reload enabled
docker-compose --profile dev up neotracker-dev

# Access the development server at http://localhost:3001
```

### With Mock API Server

```bash
# Run with mock server for API testing
docker-compose --profile mock up

# This starts:
# - React app on port 3000
# - Mock API server on port 1080
```

## Docker Commands

### Build Images

```bash
# Build production image
docker build -t neotracker:latest .

# Build development image
docker build -f Dockerfile.dev -t neotracker:dev .
```

### Run Containers

```bash
# Run production container
docker run -p 3000:80 neotracker:latest

# Run development container with volume mount
docker run -p 3001:3000 -v $(pwd):/app neotracker:dev
```

### Clean Up

```bash
# Stop all containers
docker-compose down

# Remove containers and networks
docker-compose down --remove-orphans

# Remove images
docker-compose down --rmi all
```

## Environment Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` with your specific configuration:
- NASA API Key
- Firebase configuration
- API endpoints

## Development Workflow

1. Make changes to your code
2. The development container will automatically reload
3. For production changes, rebuild the image:
```bash
docker-compose build neotracker-app
```

## Troubleshooting

### Port Conflicts
If ports 3000 or 3001 are in use, modify the ports in `docker-compose.yml`:
```yaml
ports:
  - "3002:80"  # Change to available port
```

### Node.js Version Issues
The Dockerfile uses Node.js 16 Alpine for compatibility. If you encounter issues, you can modify the base image in the Dockerfile.

### Volume Mount Issues (Windows)
On Windows, ensure Docker Desktop is configured to share the drive where your project is located.

## Production Deployment

For production deployment:

1. Build the production image
2. Push to your container registry
3. Update the image reference in docker-compose.yml
4. Deploy using your preferred orchestration platform

Example:
```bash
# Build and tag for production
docker build -t your-registry/neotracker:v1.0.0 .

# Push to registry
docker push your-registry/neotracker:v1.0.0

# Update docker-compose.yml to use the new image
# Deploy to your production environment
```
