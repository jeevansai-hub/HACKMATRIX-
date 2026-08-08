# Security Rules

Never commit secrets.

Never commit `.env`.

Only `.env.example` may be committed.

Never expose private credentials to the frontend.

Frontend environment variables must contain only public configuration.

Validate all backend input.

Authentication and authorization must be enforced server-side when implemented.

Do not trust frontend role information.

Do not log passwords, tokens, API keys, or sensitive personal data.

Do not introduce authentication infrastructure until authentication is actually required.
