# Project Structure

## Repository Layout

```text
.
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/restaurant/api/
│       ├── main/resources/application.yml
│       └── test/java/com/restaurant/api/
├── frontend/
│   ├── angular.json
│   ├── package.json
│   └── src/
│       ├── app/
│       ├── index.html
│       ├── main.ts
│       └── styles.css
├── docker-compose.yml
├── README.md
└── .kiro/steering/
```

## Backend Organization

Backend package root:

```text
com.restaurant.api
```

Current packages:

- `config`: cross-cutting backend configuration such as CORS.
- `menu`: menu item document, repository, and controller.
- `order`: order document, order line, status enum, repository, and controller.

Preferred growth pattern:

- Keep each domain area in its own package.
- Add a service class inside the relevant domain package when business logic grows.
- Add request/response DTOs when API payloads diverge from persistence documents.
- Keep persistence records and API models simple until requirements justify extra layers.

## Frontend Organization

Current Angular app files:

- `app.component.*`: scratch restaurant ordering UI.
- `restaurant-api.service.ts`: HTTP API access.
- `models.ts`: frontend interfaces for menu, cart, and orders.
- `category-filter.pipe.ts`: menu filtering helper.

Preferred growth pattern:

- Split large UI areas into feature folders, for example:
  - `menu/`
  - `orders/`
  - `checkout/`
  - `admin/`
- Keep reusable UI controls in a shared folder only after real reuse appears.
- Keep HTTP services separate from components.

## Generated And Local Runtime Files

These paths are generated or local runtime output:

- `backend/target/`
- `frontend/node_modules/`
- `frontend/dist/`
- `data/mongo/`

Do not use generated files as source of truth. Update source files and rebuild instead.

## Naming Conventions

- Java classes: `PascalCase`.
- Java packages: lowercase domain names.
- TypeScript interfaces and classes: `PascalCase`.
- Angular files: kebab-case or Angular CLI defaults.
- REST resources: plural nouns, for example `/api/menu-items` and `/api/orders`.

## Change Guidelines

- Keep backend and frontend contracts synchronized.
- Update README or steering files when setup, architecture, or major workflow assumptions change.
- Run backend and frontend builds after meaningful code changes.
- Keep scratch work production-aware: avoid shortcuts that will make authentication, validation, or deployment harder later.

