# AGENTS.md

## Project
Excalidraw — open-source collaborative whiteboard with hand-drawn aesthetic. TypeScript monorepo with Yarn 1.22 workspaces.

## Environment
- Node 22+, Yarn 1.22
- `yarn` → install
- `yarn start` → dev server (excalidraw-app)
- `yarn test:app` → unit tests (vitest)
- `yarn test:typecheck` → TypeScript typecheck
- `yarn test:code` → ESLint (0 warnings allowed)
- `yarn test:other` → Prettier check
- `yarn test:all` → run all of the above
- `yarn build:packages` → build common, math, element, excalidraw in order
- `yarn build` → build full app

## Project Structure
- `packages/common/` — shared utilities and types (available to all)
- `packages/math/` — geometric primitives (no deps on other packages)
- `packages/element/` — element definitions, factories, mutation, rendering
- `packages/excalidraw/` — main app package (React components, state, canvas)
- `packages/utils/` — public utility helpers for consumers
- `excalidraw-app/` — deployable web app wrapping the excalidraw package

## Code Style
- TypeScript strict, no `any`
- Named exports only, no default exports
- `import type` or inline `type` modifier for type-only imports
- ESLint enforces `@typescript-eslint/consistent-type-imports` at error level

## Architecture
- Custom state via `actionManager.dispatch()` (NOT Redux/Zustand/MobX)
- Canvas 2D API rendering (NOT react-konva/fabric.js/pixi.js)
- Dependency direction (must not be inverted):
  ```
  math ← element ← excalidraw
  common → (any)
  utils → (any)
  ```

## Guardrails
- NEVER assign element properties directly (`element.x = 10`) — use `mutateElement()`
- NEVER construct raw element objects — use factory functions from `packages/element/src/newElement.ts`
- NEVER add npm dependencies without approval
- NEVER import `@excalidraw/excalidraw` at runtime from `common`, `element`, `math`, or `utils`
- NEVER reimplement geometry that exists in `@excalidraw/math`
- After adding a new export to `packages/element/src/`, always re-export it from `packages/element/src/index.ts`
