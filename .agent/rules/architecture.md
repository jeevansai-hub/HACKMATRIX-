# HackMatrix Architecture Rules

HackMatrix is an MVP-focused project.

Primary principles:

1. Simplicity over complexity.
2. Build only what the current requirement needs.
3. Prefer maintainable solutions.
4. Avoid premature abstraction.
5. Avoid unnecessary dependencies.
6. Keep frontend and backend responsibilities separate.
7. Preserve a clear path for future expansion.

Architecture:

Monorepo
+
React frontend
+
FastAPI backend
+
PostgreSQL when required

Use a modular monolith.

Do NOT introduce microservices.

Do NOT introduce:

- Kafka
- RabbitMQ
- Redis
- Kubernetes
- Docker
- GraphQL
- Terraform
- Elasticsearch
- message brokers
- event-driven infrastructure

unless explicitly approved because a real requirement exists.

Do not create infrastructure simply because it is common in enterprise systems.
