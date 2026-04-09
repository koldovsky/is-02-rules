# Excalidraw Editor Package

This workspace is the reusable editor package published as `@excalidraw/excalidraw`. It contains the editor component, actions, scene/export code, rendering, history, WYSIWYG text handling, and a large Vitest suite.

## Local Map

- `actions/`: action manager entries, shortcuts, and command wiring.
- `components/`: editor UI, canvas containers, menus, dialogs, and the main editor component.
- `scene/`: export, scrolling, zoom, and scene helpers.
- `renderer/`: static and interactive scene rendering.
- `tests/`: package-level interaction, export, regression, and data tests.
- `wysiwyg/`: text editing behavior.

## Local Commands

- `npx vitest run packages/excalidraw/tests/<file>.test.tsx`
- `npx vitest run packages/excalidraw/tests/data/restore.test.ts`
- `yarn build:excalidraw`

## Rules

### 1. Respect Package Boundaries And Local Imports

Inside this package, use direct relative imports for internal modules and use `editor-jotai` for editor state access. Do not route internal code through the package barrel or raw `jotai`.

#### How to verify

- Run `yarn test:code`.
- Search the touched files for forbidden imports from `@excalidraw/excalidraw` or `jotai`.
- Confirm the diff kept internal dependencies local to the package.

### 2. Treat Scene, Export, Restore, And History As Compatibility Surfaces

Changes to element shape, app-state defaults, export output, restore behavior, and history semantics can break existing drawings and tests quickly. Keep those changes narrow and backed by explicit tests.

#### How to verify

- Run the closest tests, such as `export.test.tsx`, `history.test.tsx`, `regressionTests.test.tsx`, or `tests/data/restore.test.ts`.
- Review snapshot diffs carefully for element schema or export output changes.

### 3. Keep Hot Paths Focused And Performance-Aware

`components/App.tsx`, `renderer/`, `scene/`, `history.ts`, `lasso/`, and `wysiwyg/` are high-impact areas. Favor local edits over broad refactors and avoid extra per-frame or per-pointer work unless the task requires it.

#### How to verify

- Inspect the diff for broad cross-folder churn in hot paths.
- Run the nearest interaction or rendering tests for the changed module.
- If behavior changed in a hot path, make sure the test update is focused and not a broad unrelated snapshot rewrite.
