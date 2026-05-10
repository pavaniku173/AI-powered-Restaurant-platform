---
name: restaurant-frontend
description: Use when working on the Angular frontend for this restaurant app, including UI flows, components, styling, forms, API services, and TypeScript models.
---

# Restaurant Frontend Skill

## Workflow

1. Read `.kiro/steering/qwen-handoff.md`.
2. Read `.agents/frontend-agent.md`.
3. Read `.rules/frontend-rules.md`.
4. Keep HTTP logic in Angular services.
5. Keep TypeScript models aligned with backend payloads.
6. Preserve clear loading, empty, success, and error states.
7. Build with local npm scripts.

## UX Direction

- Build usable restaurant workflows, not marketing pages.
- Keep staff-facing screens efficient and scannable.
- Keep customer-facing flows simple and clear.
- Avoid UI decisions that hide important order or menu state.
- Preserve the Mexican flag header, `Party All Season` gold glitter text, and scrolling announcement unless explicitly changed.

## Verification

```bash
cd frontend
npm run build
```
