# Agent Operating Guide

This repository is a scratch full-stack restaurant application intended to evolve into a real product. Agents working here should preserve that direction and avoid demo-only shortcuts.

## Project Snapshot

- Backend: Java 17, Spring Boot, Maven, MongoDB.
- Frontend: Angular, standalone components, strict TypeScript.
- Database: MongoDB with `menu_items` and `orders` collections.
- Steering context: `.kiro/steering/`.
- Project skills: `.project-skills/`.
- Rules: `.rules/`.

## Default Workflow

1. Read `.kiro/steering/qwen-handoff.md` first for the current full project state.
2. Read `.kiro/steering/product.md`, `.kiro/steering/tech.md`, and `.kiro/steering/structure.md` before meaningful changes.
3. Use the relevant role file in `.agents/` for the kind of work being done.
4. Follow `.rules/project-rules.md` plus any layer-specific rules.
5. Make focused source changes only. Do not edit generated output such as `backend/target`, `frontend/dist`, `frontend/node_modules`, or `data/mongo`.
6. Verify backend and frontend builds after meaningful source changes.

## Architecture Principles

- Backend owns trusted business decisions: totals, statuses, timestamps, validation, persistence.
- Frontend owns interaction quality: clear state, useful forms, readable operational UI.
- MongoDB documents should remain aligned with backend domain records until dedicated DTOs or schemas are justified.
- Introduce abstractions only when complexity or repeated behavior makes them useful.

## Current UI Snapshot

- Brand: `Lupeo's Party`.
- Header brand text: `Party All Season`.
- Header style: Mexican flag-inspired green, light center, and red band.
- Header brand text uses gold glitter animation.
- Scrolling strip below header says `We are accepting all orders`.
- Main flow: menu grid, options modal, cart summary, two-column checkout, confirmation.
- Menu: expanded Mexican food items priced from $12 to $42 before customization.
- Customization: toppings and note field change item price, capped at $50.

## Runtime Commands

MongoDB with Docker:

```bash
docker compose up -d mongo
```

MongoDB local fallback:

```bash
mongod --dbpath data/mongo --bind_ip 127.0.0.1 --port 27017 --nounixsocket
```

Backend:

```bash
cd backend
mvn spring-boot:run
```

Frontend:

```bash
cd frontend
npm start
```
