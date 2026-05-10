# Testing Rules

## Baseline

Every meaningful change should pass:

```bash
cd backend
mvn -q -DskipTests package
```

```bash
cd frontend
npm run build
```

## Backend Tests

Add tests for:

- Order total calculation.
- Required field validation.
- Order status updates.
- Not-found behavior.
- Any service introduced for business logic.

## Frontend Tests

Add tests or manual verification for:

- Menu loading.
- Cart add/remove behavior.
- Order submission validation.
- API failure states.
- Responsive layout after UI changes.

## Smoke Tests

For local API checks:

```bash
curl -s http://localhost:8080/api/menu-items
```

```bash
curl -s http://localhost:8080/api/orders
```

