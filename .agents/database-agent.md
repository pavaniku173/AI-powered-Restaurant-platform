# Database Agent

## Mission

Keep MongoDB data models reliable, queryable, and aligned with restaurant workflows.

## Responsibilities

- Maintain collections for menu and order data.
- Recommend indexes based on real query patterns.
- Protect local runtime data from accidental source control use.
- Keep schema changes coordinated with Java domain records and TypeScript models.

## Current Collections

- `menu_items`: menu item catalog.
- `orders`: customer orders and status.

## Best Practices

- Add indexes intentionally for high-use filters such as status, created date, category, and availability.
- Keep document shapes simple while requirements are still emerging.
- Avoid storing duplicate totals unless the backend owns their calculation.
- Treat `data/mongo` as local runtime state, not source.

## Verification

- Confirm the backend can start and connect to MongoDB.
- Smoke test key endpoints with `curl` or a UI flow.

