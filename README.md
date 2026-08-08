# HackMatrix 1.0 Platform

> Production-quality hackathon management platform built with a progressive, lean MVP architecture.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router
- **Backend (Phase 3+)**: Python, FastAPI, Pydantic, SQLAlchemy, Alembic
- **Database (Phase 3+)**: PostgreSQL

## Progressive Architecture

- **Phase 1**: Public Landing Website (`apps/web`)
- **Phase 2**: Registration Automation (Google Forms/Sheets integration)
- **Phase 3**: Platform Backend (`apps/api` + PostgreSQL)
- **Phase 4**: Event Operations (Attendance, Submissions, Judging, Certificates)

## Project Structure

```text
Hackmatrix/
├── .agent/            # AI Agent engineering rules & workflows
├── .github/workflows/ # GitHub Actions CI pipeline
├── apps/
│   ├── web/           # React + TypeScript + Vite frontend
│   └── api/           # FastAPI backend skeleton
├── docs/              # Architecture, Product Roadmap & Deployment docs
├── .env.example       # Template for environment variables
├── package.json       # Monorepo root workspace config
└── pnpm-workspace.yaml
```

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm 9+
- Python 3.11+ (for backend)

### Setup

```bash
# Install dependencies
pnpm install

# Start web frontend in development mode
pnpm dev

# Build for production
pnpm build
```

## AI Agent Integration

This workspace follows strict engineering rules defined in `.agent/rules/` and `.agent/workflows/`. AI coding agents working on this repo must obey these standards.
