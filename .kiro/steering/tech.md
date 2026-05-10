# Technical Context

## Stack

- Backend: Java 17, Spring Boot 3.3.x, Maven.
- Frontend: Angular 18, standalone components, TypeScript strict mode.
- Database: MongoDB.
- Local services: `docker-compose.yml` for MongoDB, with direct `mongod` as a local fallback.

## Runtime URLs

- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:8080/api`
- MongoDB: `mongodb://localhost:27017/restaurant_app`

## Backend Guidelines

- Keep REST endpoints under `/api`.
- Use Spring Data MongoDB repositories for persistence.
- Use validation annotations on request models where appropriate.
- Keep server-calculated fields server-owned. For example, order `total`, `status`, and `createdAt` are set by the backend.
- Use clear HTTP status codes:
  - `201 Created` for successful creates.
  - `204 No Content` for successful deletes.
  - `404 Not Found` when an entity does not exist.
  - `400 Bad Request` for invalid request payloads.
- Keep controllers thin. Introduce services when business rules grow beyond simple CRUD.
- Avoid putting production secrets in source files. Use environment variables such as `MONGODB_URI`.

## Frontend Guidelines

- Prefer standalone Angular components and strict TypeScript.
- Keep API calls in Angular services, not directly in templates.
- Keep UI state explicit with signals where it fits the current Angular style.
- Use small, focused models in `src/app/models.ts` until the domain grows enough to split them.
- Keep forms practical and validation visible.
- Do not trust frontend totals or status decisions for persisted order data.
- Current UI state is concentrated in `frontend/src/app/app.component.ts`.
- Current primary template and styling live in `frontend/src/app/app.component.html` and `frontend/src/app/app.component.css`.
- Current pricing customization is frontend-computed: base price + toppings + custom note fee, capped at $50.
- Before production, move trusted pricing rules to the backend.

## Database Guidelines

Current collections:

- `menu_items`
- `orders`

Current order lines persist toppings and preferences through `OrderLine`.

MongoDB documents should stay aligned with the Java records in the backend domain packages. Add indexes when query patterns become clear, especially for:

- Order status.
- Order creation date.
- Menu category.
- Menu availability.

## Verification Commands

Backend:

```bash
cd backend
mvn -q -DskipTests package
```

Frontend:

```bash
cd frontend
npm run build
```

Local MongoDB with Docker:

```bash
docker compose up -d mongo
```

Local MongoDB without Docker:

```bash
mongod --dbpath data/mongo --bind_ip 127.0.0.1 --port 27017 --nounixsocket
```

## Known Environment Notes

- Java 17 and Maven are expected.
- Angular CLI is installed locally through `frontend/package.json`; use npm scripts rather than assuming a global `ng`.
- Node should ideally be an LTS version for regular development.
- Docker may not be running locally, so direct `mongod` is a valid fallback.
