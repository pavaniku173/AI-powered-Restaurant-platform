# Security Rules

## Secrets

- Do not commit real credentials, API keys, connection passwords, or private tokens.
- Use environment variables for sensitive configuration.
- Keep `.env` files ignored unless an example file is intentionally created.

## API

- Validate all request bodies.
- Do not trust client-calculated totals, roles, statuses, or timestamps.
- Keep CORS scoped to known origins.
- Add authentication before exposing admin or order-management capabilities beyond local development.

## Dependencies

- Review npm and Maven dependency changes.
- Address high-risk dependency audit findings before production deployment.
- Prefer maintained libraries and current LTS runtimes.

## Logging

- Do not log sensitive customer data beyond what is necessary for debugging.
- Avoid logging payment data if payment features are added.

