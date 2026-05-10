# Backend Rules

## API Design

- Keep API routes under `/api`.
- Use plural resource names such as `/api/menu-items` and `/api/orders`.
- Use clear HTTP status codes and meaningful error responses.
- Validate input at the API boundary.

## Business Logic

- Backend owns order totals, status, timestamps, and persistence decisions.
- Add services when business rules grow beyond simple CRUD.
- Keep controllers thin and readable.
- Do not let frontend payloads override trusted server fields.

## Persistence

- Use Spring Data MongoDB repositories.
- Keep MongoDB collection names explicit with `@Document`.
- Add indexes when query patterns justify them.
- Use `MONGODB_URI` for environment-specific database configuration.

## Testing

- Add focused tests for calculations, validation, status transitions, and controller behavior.
- At minimum, compile the backend after source changes.

