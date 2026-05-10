# Database Rules

## MongoDB

- Treat MongoDB as the application database, not as a cache.
- Keep document shapes aligned with backend records.
- Avoid unnecessary nesting until query patterns require it.
- Store local MongoDB data in `data/mongo` only for development.

## Collections

- `menu_items` stores catalog entries.
- `orders` stores customer order records.

## Indexing

Consider indexes when these queries become frequent:

- Orders by `status`.
- Orders by `createdAt`.
- Menu items by `category`.
- Menu items by `available`.

## Data Integrity

- Backend calculates order totals.
- Backend controls order lifecycle timestamps.
- Do not rely on frontend-only validation for persisted data.

