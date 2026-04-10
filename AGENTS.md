# AGENTS

## Project snapshot
- Name: `is-02-rules`
- Type: JavaScript/TypeScript monorepo
- Package manager: `yarn`
- Main work areas: `packages/`, `excalidraw-app/`, `scripts/`

## Setup
- Install: `yarn install`
- Lint: `yarn lint`
- Typecheck: `yarn typecheck`
- Test: `yarn test`

## Repository conventions
- Keep feature code inside existing package boundaries.
- Prefer small focused PRs and scoped changes.
- Do not modify protected infra files unless explicitly requested.
- Follow `.cursor/rules/*.md` for architecture, security, testing, and module guardrails.

## Common workflows
- New component: use `/generate-component`.
- Safe cleanup: use `/refactor`.
- Failure investigation: use `/analyze-error`.

## Validation checklist
- Lint/typecheck/tests green for touched scope.
- No secret material in staged files.
- No unintended changes to protected files.
- Rule-specific "How to verify" completed for relevant rules.
