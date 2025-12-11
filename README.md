# Lawya - Platform Scaffold

A containerized monorepo for the Lawya platform featuring a Next.js 14 frontend, Node.js/Express backend, and shared TypeScript interfaces.

## Architecture

```
lawya/
├── packages/
│   └── interfaces/          # Shared TypeScript interfaces
├── apps/
│   ├── web/                 # Next.js 14 frontend (App Router, TypeScript, Tailwind)
│   └── api/                 # Node.js/Express backend API
├── docker-compose.yml       # Multi-container orchestration
├── package.json             # Root monorepo configuration
└── README.md
```

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, React 18
- **Backend**: Node.js 18, Express, TypeScript
- **Database**: PostgreSQL (via Supabase)
- **Object Storage**: Wasabi S3
- **Package Manager**: npm with workspaces
- **Containerization**: Docker & Docker Compose

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker & Docker Compose (for container deployment)

## Quick Start

### Local Development

1. **Clone and install**
   ```bash
   git clone <repo-url>
   cd lawya
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Run in development mode**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:3000
   - API: http://localhost:3001

### Docker Deployment

1. **Build and start containers**
   ```bash
   docker compose up
   ```

2. **Access services**
   - Frontend: http://localhost:3000
   - API: http://localhost:3001
   - Database: localhost:5432

3. **Stop containers**
   ```bash
   docker compose down
   ```

## Scripts

### Root Level

```bash
npm run dev          # Start frontend and API in development mode
npm run build        # Build all packages and applications
npm run lint         # Run linter on all packages
npm run test         # Run tests on all packages
npm run docker:build # Build Docker images
npm run docker:up    # Start Docker containers
npm run docker:down  # Stop Docker containers
npm run clean        # Clean all node_modules and build artifacts
```

### Workspace-specific

```bash
npm --workspace=packages/interfaces run build
npm --workspace=web run dev
npm --workspace=api run build
```

## Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

- **Database**: PostgreSQL credentials
- **Supabase**: URL and API keys
- **Wasabi S3**: Credentials and bucket configuration
- **API/Web**: URLs and environment settings

### API Configuration Endpoint

The API exposes configuration via `/config`:

```bash
curl http://localhost:3001/config
```

### Health Check

Both API and frontend support health checks:

```bash
curl http://localhost:3001/health
```

## Project Structure

### Shared Interfaces (`packages/interfaces`)

Define common TypeScript interfaces used across frontend and backend:

- `AppConfig`: Application configuration interface
- `HealthCheckResponse`: Health check response format
- `ApiErrorResponse`: Standard error response format
- `ApiSuccessResponse`: Standard success response format

### Frontend (`apps/web`)

Next.js 14 application with:

- App Router for routing
- TypeScript for type safety
- Tailwind CSS for styling
- Health check display
- Configuration viewer
- API integration example

### Backend (`apps/api`)

Express server with:

- Health check endpoint (`/health`)
- Configuration endpoint (`/config`)
- Wasabi S3 client helpers
- Supabase integration examples
- CORS enabled
- Error handling middleware

## Services in Docker Compose

1. **db**: PostgreSQL 15 database
2. **api**: Node.js/Express API server
3. **web**: Next.js frontend application

## Render Deployment

The docker-compose configuration is optimized for Render deployment:

1. Create Docker image in Render
2. Set environment variables in Render dashboard
3. Deploy via Git push to main branch

## Development Workflow

1. Create feature branch: `git checkout -b feat/your-feature`
2. Make changes in appropriate workspace
3. Build and test: `npm run build && npm run test`
4. Lint: `npm run lint`
5. Commit and push
6. Create pull request

## CI/CD Pipeline

GitHub Actions workflow (`.github/workflows/ci.yml`) includes:

- Dependencies installation
- Build verification
- Linting checks
- Test execution
- Docker image building

## Wasabi S3 Integration

The `packages/api/src/services/wasabi.ts` provides S3 helpers:

- `uploadFile()`: Upload to Wasabi
- `getFile()`: Download from Wasabi
- `deleteFile()`: Remove from Wasabi
- `listFiles()`: List bucket contents

Usage:

```typescript
import { wasabiClient } from './services/wasabi';

await wasabiClient.uploadFile('path/to/file', fileContent);
```

## Supabase Integration

The `packages/api/src/services/supabase.ts` provides database helpers:

- `supabaseClient`: Preconfigured Axios instance
- `queryDatabase()`: Execute SQL queries
- `getSupabaseConfig()`: Get configuration status

## Troubleshooting

### Port conflicts

Change ports in `docker-compose.yml` or local scripts.

### Database connection issues

Ensure PostgreSQL is running and credentials match `.env.local`.

### Build failures

```bash
npm run clean
npm install
npm run build
```

## Contributing

1. Follow the existing code style
2. Use TypeScript for type safety
3. Add tests for new features
4. Update README for significant changes
5. Ensure CI/CD passes before merging

## License

MIT
