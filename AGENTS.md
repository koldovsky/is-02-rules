# Agent instructions (Excalidraw monorepo)

This file orients automated coding agents. **Authoritative detail** lives in [`.cursor/rules/`](.cursor/rules/) and [`.github/copilot-instructions.md`](.github/copilot-instructions.md); prefer those when they conflict with a short summary here.

## Project

- **Name:** `excalidraw-monorepo` (private Yarn workspaces monorepo).
- **Package manager:** Yarn 1.x (`yarn@1.22.22`); **Node:** `>=18`.
- **Main packages:** `packages/excalidraw`, `packages/common`, `packages/element`, `packages/math`, `packages/utils`; app shell: `excalidraw-app`; examples under `examples/*`.

## Commands (from repo root)

| Task | Command |
|------|---------|
| Unit tests (Vitest) | `yarn test` or `yarn test:app` |
| Full CI-style checks | `yarn test:all` |
| ESLint | `yarn test:code` |
| Typecheck | `yarn test:typecheck` |
| Prettier (check) | `yarn test:other` |
| Dev server | `yarn start` (runs `excalidraw-app`) |
| Build packages | `yarn build:packages` |

After substantive changes, run the relevant tests and at least `yarn test:code` / `yarn test:typecheck` when touching TypeScript or React.

## Protected / high-risk files

Do **not** change these without explicit human approval, full dependency understanding, full test suite green, and documented manual QA:

| Concern | Path in this repo |
|---------|-------------------|
| Render pipeline | `packages/excalidraw/scene/Renderer.ts` |
| File format / restore | `packages/excalidraw/data/restore.ts` |
| Action dispatch | `packages/excalidraw/actions/manager.tsx` |
| Core editor types | `packages/excalidraw/types.ts` |

The always-on Cursor rule [`.cursor/rules/do-not-touch.mdc`](.cursor/rules/do-not-touch.mdc) lists equivalent legacy `src/...` paths; treat the **packages/excalidraw** paths above as the real locations here.

## Architecture (editor package)

- **State:** Custom `actionManager` only — dispatch via `actionManager` / registered actions, not Redux, Zustand, MobX, etc. `AppState` lives in `packages/excalidraw/types.ts`.
- **Drawing:** HTML5 Canvas 2D via the existing scene/render pipeline — not react-konva, Fabric, or Pixi for the main surface.
- **Dependencies:** No new npm packages without explicit approval.

## Imports (monorepo)

- Cross-package: use root `tsconfig` aliases (`@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`, etc.). Do not import via raw `packages/...` filesystem paths.
- Inside `packages/excalidraw`: prefer relative imports; do not import the root `@excalidraw/excalidraw` barrel from app code in that package (ESLint restricts this).
- `excalidraw-app` may use the public `@excalidraw/excalidraw` API.

## Code style (short)

- TypeScript strict; no `any` / `@ts-ignore` without strong justification. Prefer `import type`.
- React: functional components, hooks rules, small components. Styling: match existing patterns (e.g. SCSS / modules as used nearby).
- Naming: PascalCase components/types, camelCase functions/vars, ALL_CAPS constants.
- Math code: include `packages/math/src/types.ts` in context; use the `Point` type instead of ad-hoc `{ x, y }`.

## i18n

- Source strings: `packages/excalidraw/locales/en.json`. Keys drive `TranslationKeys` / `t()` / `<Trans />`. Avoid hardcoded user-visible English. Other locales are often Crowdin-managed; see `packages/excalidraw/locales/README.md`.

## Testing

- **Vitest** + **`vi`** for mocks; **React Testing Library** with `screen` and accessible queries. Colocate `*.test.ts(x)` with source (or follow each package’s `tests/` layout). Avoid introducing `jest.*` in Vitest files.

## Further reading

- [`.cursor/rules/architecture.mdc`](.cursor/rules/architecture.mdc) — state, rendering, dependencies.
- [`.cursor/rules/conventions.mdc`](.cursor/rules/conventions.mdc) — components, TS, filenames.
- [`.cursor/rules/monorepo-imports.mdc`](.cursor/rules/monorepo-imports.mdc) — import boundaries.
- [`.cursor/rules/i18n.mdc`](.cursor/rules/i18n.mdc) — translations.
- [`.cursor/rules/testing.mdc`](.cursor/rules/testing.mdc) — Vitest / RTL.
