# HackMatrix Architecture Overview

## Simplified Monorepo Architecture

```text
HackMatrix Platform
        │
        ├── Web
        │    └── React + TypeScript + Vite
        │
        └── API
             └── FastAPI + Python
                  │
                  └── PostgreSQL
```

## Progressive Implementation Strategy

```text
Phase 1
Public Website (React + TypeScript + Vite + Tailwind)
        │
        ▼
Phase 2
Registration Automation (Google Forms + Google Sheets + Apps Script)
        │
        ▼
Phase 3
Platform Backend (FastAPI + PostgreSQL)
        │
        ▼
Phase 4
Event Operations (Attendance, Submissions, Judging, Certificates)
```

## Technology Selection Principles

- **Frontend**: Vite + React for fast build times, strict TypeScript, Tailwind CSS for scalable styling, Framer Motion & Lucide React for modern aesthetics.
- **Backend**: FastAPI for async high performance, automatic OpenAPI schema generation, Pydantic data validation.
- **Database**: PostgreSQL for robust relational structured data (Participants, Teams, Scores).
- **Automation**: Google Forms & Sheets for Phase 2 zero-infrastructure attendee capture.
