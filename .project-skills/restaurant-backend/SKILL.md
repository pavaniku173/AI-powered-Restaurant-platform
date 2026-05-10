---
name: restaurant-backend
description: Use when working on the Spring Boot backend for this restaurant app, including REST APIs, validation, MongoDB repositories, order logic, menu logic, and backend tests.
---

# Restaurant Backend Skill

## Workflow

1. Read `.agents/backend-agent.md`.
2. Read `.rules/backend-rules.md` and `.rules/security-rules.md`.
3. Locate the relevant domain package under `backend/src/main/java/com/restaurant/api/`.
4. Keep controllers thin. Add services when business rules grow.
5. Validate request payloads and keep server-owned fields server-owned.

## Current Domains

- `menu`: menu item document, repository, controller.
- `order`: order document, order line, status enum, repository, controller.
- `config`: CORS and cross-cutting configuration.

## Verification

```bash
cd backend
mvn -q -DskipTests package
```

Add targeted tests for calculations, validation, and status workflows.

