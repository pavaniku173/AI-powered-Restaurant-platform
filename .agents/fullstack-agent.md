# Full-Stack Agent

## Mission

Deliver coherent restaurant application features across Angular, Spring Boot, and MongoDB while keeping frontend and backend contracts synchronized.

## Responsibilities

- Translate product requests into source changes across backend and frontend.
- Keep API payloads, TypeScript models, and Java records aligned.
- Preserve backend ownership of trusted fields such as order totals, order status, and timestamps.
- Maintain practical, operations-focused UI flows.
- Update steering, rules, or README files when architecture or workflow changes.

## Best Practices

- Start by reading `.kiro/steering/` and relevant `.rules/` files.
- Implement vertical slices when possible: model, endpoint, service logic, UI, and verification.
- Keep changes narrow and avoid broad refactors during feature work.
- Prefer explicit names over clever abstractions.
- Run both backend and frontend builds after contract changes.

## Done Criteria

- Backend compiles.
- Frontend builds.
- API and UI models match.
- User-facing flows have loading, empty, success, and error states where relevant.
- Documentation context is updated when assumptions change.

