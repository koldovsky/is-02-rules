# Project Overview
`excalidraw-monorepo` is a Yarn workspace repo for:
- The production app in `excalidraw-app/`
- The published editor and supporting packages in `packages/*`
- Integration examples in `examples/*`

Main stack:
- TypeScript, React 19, Vite 5
- Vitest 3, ESLint, Prettier
- SCSS
- Firebase + Socket.IO for collaboration

# Setup & Commands
Run from repo root:

- Install: `yarn install`
- Dev app: `yarn start`
- Build app: `yarn build`
- Build packages only: `yarn build:packages`
- Lint: `yarn test:code`
- Typecheck: `yarn test:typecheck`
- Tests: `yarn test` (or `yarn test:app`)
- Full check: `yarn test:all`
- Format check: `yarn test:other`

# Architecture
- `excalidraw-app/index.tsx` boots the app; `excalidraw-app/App.tsx` composes app-level UI.
- `excalidraw-app/components/*` contains app-only UI (menus, sidebars, dialogs).
- `excalidraw-app/data/*` contains share/collab/network/storage logic.
  - Share backend API: `excalidraw-app/data/index.ts`
  - Firebase scene/file sync: `excalidraw-app/data/firebase.ts`
- `excalidraw-app/collab/*` contains realtime collaboration transport/state.
- `packages/excalidraw/*` is the core editor package (`@excalidraw/excalidraw`).
- `packages/element/src/*`, `packages/math/src/*`, `packages/common/src/*`, `packages/utils/src/*` contain reusable engine/helpers.
- `examples/with-nextjs` and `examples/with-script-in-browser` are integration demos, not primary app code.

# Conventions
- Component files: PascalCase (`ShareDialog.tsx`, `AppSidebar.tsx`).
- Non-component modules: camelCase or kebab-case (`fileStatusStore.ts`, `language-detector.ts`).
- Tests: `*.test.ts` / `*.test.tsx`; snapshots in `__snapshots__/`.
- Styles: colocated `*.scss`; shared tokens in `packages/excalidraw/css/variables.module.scss`.

Import/state rules from repo config:
- Use workspace aliases (`@excalidraw/common`, `@excalidraw/element`, `@excalidraw/excalidraw`, `@excalidraw/math`, `@excalidraw/utils`).
- Do not import from `jotai` directly; use app/editor wrappers (`excalidraw-app/app-jotai.ts`, `packages/excalidraw/editor-jotai.ts`).
- Inside `packages/excalidraw/**/*.{ts,tsx}` (non-test), do not import the `@excalidraw/excalidraw` barrel; use direct relative imports.

API/styling patterns:
- Network calls are `fetch(...)` with env-configured URLs.
- Share/collab payloads are encrypted/compressed before transport/storage.
- Theme/style behavior is SCSS + CSS variables (`theme--dark` and related classes).

# Rules for AI Agents
- Put app behavior changes in `excalidraw-app/*`; put reusable editor logic in `packages/*`.
- Do not place production logic in `examples/*`.
- Reuse existing modules in `packages/*` before adding new helpers in `excalidraw-app/*`.
- Match nearby naming and colocation patterns (component/test/style).
- Keep edits scoped; avoid folder moves and broad refactors unless requested.
- Respect existing lint constraints (especially restricted imports and barrel-import rules).

# Validation Checklist (VERY IMPORTANT)
Run only what matches the change scope, then escalate to full checks for larger changes.

1. Required baseline
- `yarn test:code`
- `yarn test:typecheck`

2. If runtime/editor behavior changed
- `yarn test`
- `yarn build`

3. If package boundaries/imports changed
- Confirm files are in the intended workspace (`excalidraw-app`, `packages/*`, `examples/*`).
- Confirm no direct `jotai` imports were introduced.
- Confirm `packages/excalidraw` changes do not import `@excalidraw/excalidraw` barrel.

4. If touching tests/snapshots
- Run relevant vitest tests and check snapshot diffs are intentional.

5. Pre-PR confidence run (recommended for multi-file changes)
- `yarn test:all`
