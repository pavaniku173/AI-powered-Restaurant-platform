# Project Rules

## General

- Keep source changes focused on the requested behavior.
- Do not edit generated dependency, build, or database output.
- Keep backend, frontend, and database contracts synchronized.
- Prefer clear, boring implementation over clever abstractions.
- Update documentation when setup, architecture, or major assumptions change.

## Source Of Truth

- Complete current handoff context: `.kiro/steering/qwen-handoff.md`
- Product direction: `.kiro/steering/product.md`
- Technical context: `.kiro/steering/tech.md`
- Structure: `.kiro/steering/structure.md`
- Agent behavior: `AGENTS.md` and `.agents/`
- Project skills: `.project-skills/`
- Layer rules: `.rules/`

## Qwen Sessions

- Start by reading `.kiro/steering/qwen-handoff.md`.
- Preserve the current Lupeo's Party UI details unless the user explicitly changes them.
- Keep the Qwen handoff file updated when product flow, pricing, commands, or key files change.

## Generated Files

Do not manually edit:

- `backend/target/`
- `frontend/node_modules/`
- `frontend/dist/`
- `data/mongo/`

## Verification

Run relevant builds before considering code changes complete:

- Backend: `mvn -q -DskipTests package`
- Frontend: `npm run build`
