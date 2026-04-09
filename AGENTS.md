# Excalidraw Monorepo

## Project Overview

Excalidraw is a Yarn v1 monorepo for the hosted app in `excalidraw-app/` and the reusable React package in `packages/excalidraw/`. The codebase is heavy on editor state, pointer interaction, rendering, import/export, and collaboration.

## Primary Folders

- `excalidraw-app/`: hosted app shell, collaboration, sharing, app-level state, and app tests.
- `packages/excalidraw/`: reusable editor package, actions, components, renderer, scene logic, and package tests.
- `packages/element/`: element geometry, selection, transform, binding, resize, and z-index logic.
- `packages/common/`, `packages/math/`, `packages/utils/`: shared primitives and helpers.
- `examples/`: integration examples.
- `scripts/`: build, version, locale, and release scripts.

There is no root `src/` or root `tests/` folder in this repo. Use nested `AGENTS.md` files only in real workspace folders.

## Commands

- `yarn install`
- `yarn start`
- `yarn build`
- `yarn build:packages`
- `yarn test`
- `yarn test:all`
- `yarn test:code`
- `yarn test:typecheck`
- `yarn fix`
- `npx vitest run packages/excalidraw/tests/<file>.test.tsx`
- `npx vitest run packages/element/tests/<file>.test.tsx`
- `npx vitest run excalidraw-app/tests/<file>.test.tsx`

Vitest is configured in `vitest.config.mts` with JSDOM, `setupTests.ts`, and source aliases for the workspace packages.

## Supporting Rule Docs

- `docs/ai-rules/project-architecture.md`
- `docs/ai-rules/conventions.md`
- `docs/ai-rules/testing.md`
- `docs/ai-rules/security.md`
- `docs/ai-rules/performance.md`
- `docs/ai-rules/do-not-touch.md`

Read the relevant doc before making broad changes in that area.

## Conventions

- Follow existing TypeScript, React, and naming patterns in the touched folder.
- Keep imports ordered and prefer separate `type` imports.
- Do not import directly from `jotai`; use `app-jotai` or `editor-jotai`.
- Inside `packages/excalidraw`, use direct relative imports instead of importing back through the package barrel.
- Prefer narrow fixes over broad refactors.

## Rules

### 1. Preserve Drawing And Canvas Behavior

Do not change selection, drag, resize, binding, lasso, text editing, or viewport behavior unless the task explicitly targets that interaction.

#### How to verify

- Run the nearest editor tests, such as `npx vitest run packages/excalidraw/tests/selection.test.tsx` or `npx vitest run packages/element/tests/resize.test.tsx`.
- Check the diff for unrelated pointer, tool, or scene-mutation changes.

### 2. Keep Shortcuts, Actions, And Pointer Flows Aligned

If a tool or action changes, keep keyboard shortcuts, action wiring, and pointer entry points consistent instead of fixing only one path.

#### How to verify

- Run `npx vitest run packages/excalidraw/tests/shortcuts.test.tsx`.
- Run the closest interaction or action test, such as `move`, `dragCreate`, `selection`, or an `actions/*` test.

### 3. Preserve Import, Export, And Restore Compatibility

Treat `.excalidraw` data, scene export, restore logic, and app-state defaults as compatibility surfaces. Older documents and shared scenes should still load correctly.

#### How to verify

- Run `npx vitest run packages/excalidraw/tests/export.test.tsx`.
- Run `npx vitest run packages/excalidraw/tests/data/restore.test.ts`.
- Review any snapshot changes closely.

### 4. Respect Existing Module Boundaries

Keep reusable editor logic in `packages/`, app-shell logic in `excalidraw-app/`, and avoid introducing new cross-package shortcuts or state paths.

#### How to verify

- Run `yarn test:code`.
- Search touched files for raw `jotai` imports or barrel imports inside `packages/excalidraw`.
- Confirm the changed logic lives in the module that already owns that behavior.

### 5. Isolate Collaboration And Persistence Changes

When editing collaboration, file sync, or persistence, keep the change local to those flows. Do not mix room sync, file handling, and unrelated editor behavior in one broad patch.

#### How to verify

- Run `npx vitest run excalidraw-app/tests/collab.test.tsx` if collaboration is touched.
- Inspect the diff to confirm unrelated renderer, action, or UI files were not changed without need.

### 6. Protect Sensitive Data Paths

Room keys, decrypted payloads, uploaded files, and persistence data are sensitive. Do not add logs or new UI that expose them.

#### How to verify

- Review touched logging and error handling for secrets or raw payload data.
- Confirm no new hardcoded room IDs, keys, or external endpoints were introduced.

### 7. Avoid Broad Refactors In Render-Heavy Paths

`packages/excalidraw/components/App.tsx`, `renderer/`, `scene/`, `history.ts`, and `packages/element/src/` are hot paths. Prefer localized edits and avoid adding unnecessary work inside render or pointer loops.

#### How to verify

- Inspect the diff for wide churn in hot-path files.
- Run the nearest focused tests for the changed path, such as `history`, `lasso`, `binding`, `selection`, or `export`.

### 8. Add Or Update Focused Tests When Behavior Changes

Behavior changes should come with the smallest useful test update in the nearest existing test file or helper.

#### How to verify

- Add or update the closest Vitest file under `packages/*/tests`, `packages/*/src/__tests__`, or `excalidraw-app/tests`.
- Run `npx vitest run <path-to-test>`.
