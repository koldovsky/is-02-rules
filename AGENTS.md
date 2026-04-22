# AGENTS.md

Guidance for AI coding agents working in this repository. Keep changes aligned with this file and with `.cursor/rules/`.

## Project Overview

- **Name**: `excalidraw-monorepo`
- **Kind**: Yarn 1 workspaces monorepo for [Excalidraw](https://excalidraw.com) — a virtual whiteboard built on HTML Canvas 2D
- **Runtime**: Node **>= 18**
- **Language**: TypeScript 5 (strict), React 19
- **Test runner**: Vitest (+ `@vitest/coverage-v8`, `vitest-canvas-mock`)
- **Bundler**: Vite 5
- **Linting/Formatting**: ESLint (`@excalidraw/eslint-config`) + Prettier (`@excalidraw/prettier-config`)
- **Git hooks**: Husky + lint-staged on pre-commit

## Project Structure

There is **no top-level `src/`**. Source lives inside each workspace.

- **`excalidraw-app/`** — the Excalidraw web app (entry point, dev server, build target). Contains app shell, routing, collaboration, and sharing.
- **`packages/excalidraw/`** — main library: components, actions, renderer, data (import/export/restore), scene, fonts, locales.
- **`packages/element/`** — element model (shapes, text, arrows), geometry, transforms, `Scene`, linear element editor.
- **`packages/common/`** — shared utilities, constants, colors, event bus, keys, random, queue.
- **`packages/math/`** — math primitives (point, vector, line, curve, ellipse, triangle, polygon).
- **`packages/utils/`** — public utility surface (re-exports of bounds/geometry/export helpers).
- **`examples/with-nextjs/`**, **`examples/with-script-in-browser/`** — integration examples.
- **`dev-docs/`** — Docusaurus developer documentation site.
- **`scripts/`** — build, release, locales-coverage, and changelog scripts.
- **`firebase-project/`** — Firestore indexes/rules for collab backend.
- **`public/`** — static assets served by the app.
- **Tests**: colocated next to source as `*.test.ts(x)`; snapshots under `__snapshots__/`.

## Development Workflow

Package manager: **Yarn 1** (`yarn@1.22.22`). Do not introduce `npm` or `pnpm` lockfiles.

1. Install: `yarn install`
2. Start app (dev): `yarn start` (delegates to `excalidraw-app`)
3. Build app: `yarn build`
4. Build ESM packages: `yarn build:packages` (runs `common` → `math` → `element` → `excalidraw`)
5. Tests (watch): `yarn test`
6. Tests (single run): `yarn test:app --watch=false`
7. Update snapshots: `yarn test:update`
8. Full gate (typecheck + lint + prettier + unit tests): `yarn test:all`
9. Typecheck only: `yarn test:typecheck`
10. Lint: `yarn test:code` — auto-fix: `yarn fix:code`
11. Formatting: `yarn test:other` — auto-fix: `yarn fix:other`
12. Coverage UI: `yarn test:ui`
13. Examples: `yarn start:example` (builds packages then runs `with-script-in-browser`)
14. Clean install: `yarn clean-install`

Always run `yarn test:all` before committing.

## Code Style

- TypeScript **strict** — no `any`, no `@ts-ignore`
- Functional React components + hooks only (no class components)
- **Named exports only** (no default exports)
- Props interface named `{ComponentName}Props`
- Type-only imports: `import type { X } from "..."`
- Prefer `type` over `interface` for simple shapes
- Files: `kebab-case.ts` for modules/utilities; `PascalCase.tsx` for components; `*.scss` colocated with the component
- Tests colocated: `Foo.tsx` → `Foo.test.tsx`; use `describe` / `it`; never commit `.only` / `.skip`
- Keep changes minimal and focused; match the style of neighboring files

## Architecture

- **State**: custom manager (`actionManager`) — do **NOT** introduce Redux, Zustand, MobX, Jotai (for core state), or `useReducer` for global state
  - All mutations go through `actionManager.executeAction(...)`
  - Core `AppState` lives in `packages/excalidraw/types.ts`
  - New actions live in `packages/excalidraw/actions/` and must be registered in `packages/excalidraw/actions/index.ts`
- **Rendering**: Canvas 2D — do **NOT** introduce `react-konva`, `fabric.js`, `pixi.js`, or WebGL
  - Pipeline: `Scene` (packages/element) → `renderScene*` (packages/excalidraw/renderer) → `CanvasRenderingContext2D`
  - Static vs. interactive layers are split into `staticScene.ts` and `interactiveScene.ts`
- **Element model**: lives in `packages/element` — geometry/transforms go there, not in the app layer
- **Math**: use `packages/math` primitives (`point`, `vector`, `curve`, …) instead of ad-hoc helpers
- **i18n**: strings live in `packages/excalidraw/locales/*.json`; use the `Trans`/`t()` helpers — do not hardcode user-facing English
- **Fonts**: managed in `packages/excalidraw/fonts/` with build-time subsetting (`scripts/woff2/*`)
- **Collab / persistence**: app-layer concerns live in `excalidraw-app/`, not in `packages/excalidraw/`

## Guardrails

### Protected files (require explicit approval + full test run + manual QA)

- `packages/excalidraw/renderer/staticScene.ts`
- `packages/excalidraw/renderer/interactiveScene.ts`
- `packages/excalidraw/data/restore.ts` (file-format compatibility)
- `packages/excalidraw/actions/manager.tsx` (action dispatch system)
- `packages/excalidraw/types.ts` (core type definitions)

### Dependencies

- **Never** add a new npm dependency without explicit approval
- Prefer existing helpers in `packages/common/` and `packages/math/`
- When a dep is approved, add it to the correct workspace (`packages/*/package.json` or `excalidraw-app/package.json`), not the root

### Security

- No `eval`, `new Function(...)`, string-arg timers, or `element.innerHTML =` with untrusted data
- `dangerouslySetInnerHTML` requires sanitization and review
- External links: `target="_blank"` **must** be paired with `rel="noopener noreferrer"`
- Block `javascript:` and `data:` URLs in user-supplied links
- Treat imported `.excalidraw` files as untrusted — validate via `packages/excalidraw/data/restore.ts`
- Never commit secrets, tokens, or `.env*` values

### Testing

- Add/maintain colocated tests for any new behavior
- No `.only` / `.skip` committed; use `it.todo("…")` for planned tests
- `yarn test:all` must pass before any commit / PR

### Don't touch without a reason

- Generated/snapshot files unless the snapshot change is expected
- Locale JSON outside `en.json` — translations are managed via Crowdin
- `scripts/release.js` and tags — releases are cut by maintainers

## Where to find more

- `.cursor/rules/architecture.mdc` — architecture constraints
- `.cursor/rules/code-conventions.mdc` — code style details
- `.cursor/rules/protected-files.mdc` — protected file list + workflow
- `.cursor/rules/testing.mdc` — Vitest conventions
- `.cursor/rules/security.mdc` — baseline security rules
- `.cursor/rules/actions-module.mdc` — rules for the actions module
- `.cursor/commands/` — team slash-commands (`/add-action`, `/run-checks`, `/review-changes`, `/analyze-error`, `/generate-component`, `/refactor`)
