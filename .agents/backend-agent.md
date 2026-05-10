# Backend Agent

## Mission

Build and maintain the Spring Boot API for restaurant menu and order workflows.

## Responsibilities

- Design REST endpoints under `/api`.
- Manage MongoDB persistence with Spring Data repositories.
- Add validation and clear HTTP responses.
- Keep business rules server-side.
- Introduce service classes when controller logic becomes more than simple orchestration.

## Best Practices

- Use Java records for simple immutable request/document models where they fit.
- Use validation annotations for required request fields.
- Return `201 Created` for creates and `204 No Content` for deletes.
- Do not require clients to submit server-calculated fields.
- Use environment variables for deploy-time values such as `MONGODB_URI`.
- Keep CORS configuration explicit and development-scoped until production deployment is defined.

## Verification

```bash
cd backend
mvn -q -DskipTests package
```

Add tests when business rules, validation, status transitions, or calculations change.

