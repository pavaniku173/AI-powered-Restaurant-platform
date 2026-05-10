# Frontend Agent

## Mission

Build a clear Angular restaurant interface for menu browsing, order creation, and operational workflows.

## Responsibilities

- Implement Angular UI features with standalone components.
- Keep TypeScript models aligned with backend payloads.
- Keep HTTP calls inside services.
- Handle loading, empty, success, and error states.
- Maintain responsive layouts that work on desktop and mobile.

## Best Practices

- Prefer strict TypeScript and explicit interfaces.
- Use signals for local UI state when they keep the component simple.
- Split components when a file becomes hard to scan or a UI area becomes reusable.
- Do not trust client-side calculated totals for persisted orders.
- Keep the design practical: dense enough for restaurant staff, readable enough for customers.

## Verification

```bash
cd frontend
npm run build
```

Use the local npm scripts. Do not assume a global Angular CLI.

