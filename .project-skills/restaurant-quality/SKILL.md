---
name: restaurant-quality
description: Use when reviewing, testing, or hardening this restaurant application, including regression checks, missing test coverage, security risks, and production-readiness concerns.
---

# Restaurant Quality Skill

## Workflow

1. Read `.agents/qa-agent.md`.
2. Read `.rules/testing-rules.md` and `.rules/security-rules.md`.
3. Review the changed files and API contracts.
4. Run relevant verification commands.
5. Report defects before summaries.

## Review Checklist

- Backend/frontend payloads match.
- Trusted fields are not controlled by the client.
- Validation is present at API boundaries.
- UI has clear failure and empty states.
- Generated files were not modified manually.
- Dependency or runtime changes are intentional.

## Verification

```bash
cd backend
mvn -q -DskipTests package
```

```bash
cd frontend
npm run build
```

