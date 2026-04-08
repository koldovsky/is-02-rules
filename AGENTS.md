# AGENTS.md

This file provides project-specific guidance for coding agents working in this repository.

## Quick Facts

- Monorepo name: `excalidraw-monorepo`
- Package manager: `yarn@1.22.22` (use `yarn`, not `npm`)
- Node: `>=18.0.0`
- Main workspace areas:
  - `excalidraw-app/` - app shell and app-specific runtime
  - `packages/excalidraw/` - core editor package
  - `packages/common/`, `packages/element/`, `packages/math/`, `packages/utils/` - shared modules
  - `examples/` - integration examples
  - `scripts/` - build/release/tooling scripts

## Most Used Commands

Run from repo root unless noted otherwise.

### Setup

- Install dependencies: `yarn install`
- Fresh reinstall: `yarn clean-install`

### Development

- Start app dev server: `yarn start`
- Start production-like app server: `yarn start:production`
- Build app: `yarn build`
- Build all packages: `yarn build:packages`
- Build only core package: `yarn build:excalidraw`

### Testing and Quality

- Main test run: `yarn test`
- Full CI-like checks: `yarn test:all`
- Unit/integration tests: `yarn test:app`
- Typecheck: `yarn test:typecheck`
- Lint: `yarn test:code`
- Format check: `yarn test:other`
- Coverage: `yarn test:coverage`
- Update snapshots: `yarn test:update`
- Auto-fix lint and format: `yarn fix`

### Cleanup and Maintenance

- Remove build artifacts: `yarn rm:build`
- Remove `node_modules`: `yarn rm:node_modules`

## Code Conventions

- TypeScript strict mode; avoid `any` and `@ts-ignore`.
- Use functional React components and hooks.
- Use named exports (no default exports).
- Name props as `{ComponentName}Props` for components.
- Keep tests colocated where practical (`ComponentName.test.tsx`).
- Use `import type { ... }` for type-only imports.

## Architecture Rules

- State management uses internal action flow:
  - Use `actionManager.dispatch()` for state updates.
  - Do not introduce Redux, Zustand, MobX, or similar global stores.
- Rendering architecture:
  - Canvas rendering pipeline is authoritative for drawing.
  - Do not replace drawing flow with React DOM-based drawing.
  - Do not add canvas abstraction libraries (react-konva, fabric.js, pixi.js).

## Guardrails (Must Follow)

- Do not add new npm/yarn dependencies without explicit approval.
- Do not modify protected core files unless explicitly requested and validated:
  - `src/core/renderer.ts`
  - `src/data/restore.ts`
  - `src/actions/manager.ts`
  - `src/types.ts`
- If protected files are changed, run complete tests and perform manual verification.

## Agent Workflow Expectations

When implementing code changes:

1. Read relevant files and existing local patterns first.
2. Follow `.cursor/rules/*.mdc` and this file before editing.
3. Keep changes focused and avoid unrelated refactors.
4. Reuse existing utilities before introducing new abstractions.
5. After edits, run targeted checks first, then broader checks if needed.
6. Report what changed, why, and any residual risks.

## Testing Strategy for Agents

- For small isolated component changes:
  - Run targeted tests first (nearest suite/file).
  - Run lint/typecheck if types or shared interfaces changed.
- For broader/editor-impacting changes:
  - Run `yarn test:all` when feasible.
- Minimum expected verification for most PR-sized changes:
  - `yarn test:code`
  - `yarn test:typecheck`
  - Relevant `yarn test` coverage for touched areas

## Pull Request and Review Notes

- Keep PRs scoped and descriptive.
- Include rationale, not only a list of file changes.
- Flag behavior changes, migration implications, and follow-up tasks.
- Prefer adding or updating tests alongside behavior changes.

## Security and Reliability Basics

- Never commit secrets, credentials, or private tokens.
- Validate and sanitize untrusted inputs where relevant.
- Avoid risky defaults that can leak data or broaden permissions.
- Call out security-sensitive changes explicitly in summaries.