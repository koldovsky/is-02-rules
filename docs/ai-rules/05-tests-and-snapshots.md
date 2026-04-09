# Rule: Tests and Snapshot Discipline

## Purpose
Keep test coverage aligned with code changes and prevent accidental snapshot churn.

## Requirements
- MUST add/update tests near the changed code (`excalidraw-app/tests` or relevant `packages/*` tests).
- MUST use `*.test.ts` / `*.test.tsx` naming.
- MUST review every snapshot delta before keeping it.
- MUST run non-watch tests before finalizing.

## Examples (if applicable)
- `excalidraw-app/tests/*`
- `packages/excalidraw/tests/*`
- `packages/element/tests/*`
- `packages/common/src/*.test.ts`
- `**/__snapshots__/*`

## How to verify (REQUIRED)
1. List changed tests/snapshots.
```bash
git diff --name-only | rg '__snapshots__|\\.test\\.(ts|tsx)$'
```
2. Run tests in non-watch mode.
```bash
yarn test:app --watch=false
```
3. If snapshots changed, print snapshot diff and review line-by-line.
```bash
git diff -- '**/__snapshots__/*'
```
4. Run lint/type checks.
```bash
yarn test:code
yarn test:typecheck
```
5. Violation = source behavior changed without test updates, unreviewed snapshot changes, or failed command.
