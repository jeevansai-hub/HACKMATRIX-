# HackMatrix Web Frontend

React + TypeScript + Vite frontend application for HackMatrix 1.0.

## Folder Layout

- `src/app/`: Router definitions and page layouts.
- `src/components/`: Reusable UI elements (`ui/`) and shared components (`common/`).
- `src/features/`: Feature modules added incrementally (e.g., `landing/`, `auth/`, `participants/`).
- `src/config/`: App site configuration and social constants.
- `src/hooks/`: Custom React hooks.
- `src/lib/`: Library initialization (e.g., API client, utilities).
- `src/types/`: TypeScript definitions.
- `src/utils/`: Pure helper functions.

## Commands

```bash
# Run local dev server
pnpm dev

# Build production bundle
pnpm build

# Run type checker
pnpm type-check
```
