# Security Policy

## Security Rules

- **Never Commit Secrets**: Secrets, access tokens, API keys, and database passwords must never be committed to git repositories.
- **Environment Variables**: Only commit `.env.example` templates. All runtime configurations must be read from environment variables.
- **Frontend Isolation**: Frontend environment variables must only store public configuration (`VITE_` prefix).
- **Backend Validation**: Server-side validation must be performed using Pydantic schemas.

## Reporting Vulnerabilities

If you discover a potential security vulnerability in HackMatrix, please notify the maintainers directly. Do not report security vulnerabilities through public GitHub issues.
