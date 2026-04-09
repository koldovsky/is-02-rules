---
name: ui-change-safely
description: Make focused Excalidraw UI or interaction changes without spilling into broad editor refactors. Use when changing tool UI, selection behavior, keyboard shortcuts, pointer interactions, layer UI, menus, or editor-facing components in `packages/excalidraw` and related tests. Do not use for collaboration-only work, release scripts, or large architectural rewrites.
---

# UI Change Safely

1. Read `AGENTS.md`, `docs/ai-rules/conventions.md`, `docs/ai-rules/testing.md`, and `docs/ai-rules/performance.md`.
2. Find the narrowest owner first:
- `packages/excalidraw/actions/` for action wiring and shortcuts.
- `packages/excalidraw/components/` for editor UI.
- `packages/element/src/` for geometry or selection semantics.
3. Preserve the current interaction contract unless the task explicitly changes it:
- keep keyboard, pointer, and action-manager paths aligned.
- avoid broad rewrites in render-heavy files.
- keep reusable editor logic in `packages/`, not `excalidraw-app/`.
4. Verify with the closest tests:

```bash
npx vitest run packages/excalidraw/tests/<target>.test.tsx
npx vitest run packages/element/tests/<target>.test.tsx
yarn test:code
```
