# Rule: Import Boundaries and Aliases

## Purpose
Enforce `.eslintrc.json` and `tsconfig.json` import constraints exactly.

## Requirements
- MUST use configured aliases from root `tsconfig.json` (`@excalidraw/common|element|excalidraw|math|utils`).
- MUST NOT import `jotai` directly; use `excalidraw-app/app-jotai.ts` or `packages/excalidraw/editor-jotai.ts`.
- MUST NOT import `@excalidraw/excalidraw` in non-test files under `packages/excalidraw/**/*.{ts,tsx}`.
- MUST use `import type` for type-only imports.

## Examples (if applicable)
- `excalidraw-app/App.tsx` imports Jotai wrappers from `./app-jotai`.
- Barrel restriction is defined in `.eslintrc.json` override for `packages/excalidraw`.

## How to verify (REQUIRED)
1. Search for direct `jotai` imports. Result MUST be empty.
```bash
rg 'from "jotai"|from '\''jotai'\''' excalidraw-app packages
```
2. Search for prohibited barrel imports in non-test editor-package files. Result MUST be empty.
```bash
rg '@excalidraw/excalidraw' packages/excalidraw -g '!**/*.test.ts' -g '!**/*.test.tsx'
```
3. Run lint/type checks.
```bash
yarn test:code
yarn test:typecheck
```
4. Violation = any non-empty search result or failed command.
