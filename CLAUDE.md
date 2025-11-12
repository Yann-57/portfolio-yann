# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js boilerplate project with a dual-container architecture:

- **app-next**: Next.js application with Prisma ORM, PostgreSQL, and Tailwind CSS
- **proxy**: Nginx Proxy Manager for handling SSL certificates and routing

The project uses **pnpm** as the package manager and is fully containerized with Docker.

## Architecture

### Container Setup

The project runs two separate Docker Compose stacks:

1. **Proxy Container** (`proxy/`): Nginx Proxy Manager that handles SSL termination and routing
2. **Next.js Container** (`app-next/`): Main application with Next.js + PostgreSQL

Both containers communicate via a Docker network named `{projectname}-proxy` (currently `boilerplate-proxy`).

### Database Layer

- PostgreSQL database runs as a separate service in the Next.js Docker Compose stack
- Prisma ORM manages the database schema and migrations
- Schema is defined in `app-next/prisma/schema.prisma`
- Database connection via `DATABASE_URL` environment variable using internal Docker networking (`postgres:5432`)

### Application Structure

- Next.js 15 with App Router (`app-next/src/app/`)
- TypeScript strict mode enabled
- Tailwind CSS 4 for styling
- Sitemap generation with next-sitemap (runs post-build)

## Development Commands

### Initial Setup

```bash
# 1. Create Docker network
docker network create {projectname}-proxy

# 2. Start proxy container
cd proxy
docker compose up --build

# 3. Generate SSL certificates for local development
mkcert "local.{projectname}.com"

# 4. Configure Nginx Proxy Manager
# Access http://127.0.0.1:81
# Default credentials: admin@example.com / changeme

# 5. Start Next.js application
cd app-next
docker compose up --build
```

### Daily Development

```bash
# Start development server (runs migrations + dev server with Turbopack)
cd app-next
docker compose up

# Access application at:
# - Local domain: https://local.{projectname}.com (via proxy)
# - Direct access: http://localhost:3001
```

### Database Operations

```bash
# Run migrations (auto-runs with dev command)
pnpm run migrate
# Or: npx prisma migrate dev --name init

# Access Prisma Studio (inside Next.js container)
npx prisma studio
# Then visit http://localhost:5555

# Generate Prisma Client (required after schema changes)
npx prisma generate

# Deploy migrations (production)
npx prisma migrate deploy
```

### Build & Deployment

```bash
# Build for production
pnpm run build

# Start production server
pnpm start
# Note: Runs migrations before starting

# Lint code
pnpm run lint

# Generate sitemap (runs automatically post-build)
pnpm run postbuild
```

## Environment Configuration

### Required Environment Variables

Key variables in `app-next/.env`:

- `DATABASE_URL`: PostgreSQL connection string (format: `postgresql://user:password@postgres:5432/dbname`)
- `APP_URL`: Application URL for sitemap generation
- `PROXY_NETWORK_NAME`: Docker network name (must match across proxy and app-next)
- `NODE_ENV`: Environment (development/production)
- `DOCKERFILE`: Which Dockerfile to use (Dockerfile for dev, Dockerfile.prod for production)

### Showcase Site Disable Feature

The application supports disabling the public showcase site while keeping dashboard access:

- Set `DISABLE_SHOWCASE_SITE=true` in environment
- When enabled:
  - Unauthenticated users redirect to login
  - Sitemap generation is skipped
  - Restrictive robots.txt is generated
- Documented in `app-next/README.md` (lines 30-65)

## Key Configuration Files

- `app-next/next.config.mjs`: Next.js configuration with standalone output mode
- `app-next/next-sitemap.config.js`: Sitemap generation settings
- `app-next/tsconfig.json`: TypeScript strict mode configuration
- `app-next/docker-compose.yml`: Application and database services
- `proxy/docker-compose.yml`: Nginx Proxy Manager service

## Port Mapping

- **80**: HTTP (proxy)
- **81**: Nginx Proxy Manager admin interface
- **443**: HTTPS (proxy)
- **3001**: Next.js application
- **5432**: PostgreSQL (internal to Docker network)
- **5555**: Prisma Studio

## Production Deployment

The project includes production-ready configurations:

- `app-next/Dockerfile.prod`: Production-optimized build
- `app-next/docker-compose.prod.yml`: Production compose configuration
- Next.js standalone output mode for minimal container size
- Automatic migration deployment on production start

# Instructions pour Claude

## Git Commit Rules

**IMPORTANT**: Ne JAMAIS inclure "Generated with Claude Code", "Co-Authored-By: Claude" ou toute mention similaire dans les messages de commit.

Les commits doivent être simples et directs, sans signature ou mention d'IA.
