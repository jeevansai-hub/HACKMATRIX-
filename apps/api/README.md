# HackMatrix FastAPI Backend Skeleton

Minimal FastAPI application framework prepared for Phase 3 platform expansion.

## Layout

```text
apps/api/
├── app/
│   ├── core/
│   │   ├── config.py
│   │   └── logging.py
│   ├── api/
│   │   └── router.py
│   └── main.py
├── tests/
└── pyproject.toml
```

## Running Locally

```bash
# Install dependencies
poetry install

# Start development server
uvicorn app.main:app --reload --port 8000
```
