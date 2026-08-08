# Deployment Strategy

## Overview

Keep deployment simple and progressive:

```text
Phase 1:
GitHub -> Static Web Hosting (Vercel / Netlify / Cloudflare Pages) -> Custom Domain

Phase 3:
Static Web Hosting (Frontend)
   ↓
FastAPI (Railway / Render / Cloud Hosting)
   ↓
PostgreSQL (Managed DB / Railway / Supabase)
```

## Infrastructure Avoidance

Do not use Kubernetes, Docker Compose, Terraform, or complex cloud infrastructure for MVP 1.0. Managed serverless static hosting for the frontend and simple app hosting for FastAPI provides maximum uptime with minimal maintenance overhead.
