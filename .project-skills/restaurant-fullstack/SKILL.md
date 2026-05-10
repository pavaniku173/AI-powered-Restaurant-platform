---
name: restaurant-fullstack
description: Use when implementing cross-layer restaurant application features in this repo, especially changes that touch Angular, Spring Boot APIs, MongoDB documents, or shared request/response contracts.
---

# Restaurant Full-Stack Skill

## Workflow

1. Read `.kiro/steering/qwen-handoff.md`.
2. Read `.kiro/steering/product.md`, `.kiro/steering/tech.md`, and `.kiro/steering/structure.md`.
3. Read `AGENTS.md` and `.agents/fullstack-agent.md`.
4. Check `.rules/project-rules.md`, then layer-specific rules for changed areas.
5. Implement a vertical slice when the request spans layers.
6. Keep Java records, TypeScript interfaces, API payloads, and MongoDB documents aligned.
7. Verify backend and frontend builds.

## Core Principles

- Backend owns trusted fields: totals, statuses, timestamps, and persistence decisions.
- Frontend owns interaction quality and clear state.
- Keep changes production-aware even while this is a scratch app.
- Avoid editing generated files or local runtime data.
- Update `.kiro/steering/qwen-handoff.md` when current behavior or architecture changes.

## Required Verification

```bash
cd backend
mvn -q -DskipTests package
```

```bash
cd frontend
npm run build
```
