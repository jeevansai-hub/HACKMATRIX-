# Contributing Guidelines

Thank you for contributing to **HackMatrix 1.0**!

## Development Principles

1. **Simplicity over complexity**: Build only what the current requirement needs. Avoid premature abstraction.
2. **Strict Type Safety**: All TypeScript code must pass strict type checking (`pnpm type-check`).
3. **Clean Code**: Follow PEP 8 for Python and standard React/TypeScript formatting guidelines.
4. **No Premature Infrastructure**: Do not introduce heavy middleware (brokers, caches, containers) without explicit requirement.

## Development Workflow

1. Create a feature branch off `main`.
2. Make targeted changes without mixing feature logic with infrastructure changes.
3. Run linting and type-checks:
   ```bash
   pnpm lint
   pnpm type-check
   ```
4. Verify workspace production build:
   ```bash
   pnpm build
   ```
5. Submit a pull request.
