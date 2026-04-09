# Rule: Code Placement by Workspace

## Purpose
Enforce workspace boundaries in this monorepo: `excalidraw-app`, `packages/*`, `examples/*`.

## Requirements
- MUST place app-only behavior/UI integration in `excalidraw-app/*`.
- MUST place reusable logic in `packages/*` (not in `excalidraw-app/*`).
- MUST keep `examples/*` demo-only.
- MUST keep collab/persistence integration in `excalidraw-app/data/*` and `excalidraw-app/collab/*`.
- DO NOT duplicate reusable logic in app code when `packages/*` can host it.

## Examples (if applicable)
- `excalidraw-app/App.tsx` (app composition)
- `excalidraw-app/data/firebase.ts` (app integration)
- `packages/excalidraw/index.tsx` (reusable package entry)
- `examples/with-nextjs/src/pages` (example-only)

## How to verify (REQUIRED)
1. List changed files.
```bash
git diff --name-only
```
2. Fail if production logic changed only under `examples/*`.
3. If a helper was added in `excalidraw-app/*`, confirm no equivalent belongs in `packages/*`.
4. Run baseline checks.
```bash
yarn test:code
yarn test:typecheck
```
5. Violation = any misplaced file (wrong workspace) or failed command.
