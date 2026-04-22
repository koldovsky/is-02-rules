---
description: "Add a new action to the actions module"
---

Add a new Excalidraw action named $ARGUMENTS to `packages/excalidraw/actions/`.

1. Create `action{Name}.ts` (or `.tsx` if it has a `PanelComponent`) next to existing actions
2. Export a `register*` call returning an `Action` object with:
   - `name` — unique kebab-case identifier
   - `perform(elements, appState, formData, app)` — pure, returns a new state
   - `commitToHistory` — `true` for element/appState changes, `false` for transient UI
   - `keyTest?` — if keyboard-driven
   - `PanelComponent?` — if UI-driven (React, named export)
   - `trackEvent` — analytics tag, or `false` to opt out
3. Register the action in `packages/excalidraw/actions/index.ts`
4. Update shared types in `packages/excalidraw/actions/types.ts` if needed
5. Add a colocated test (`action{Name}.test.ts`) covering the happy path and at least one edge case
6. Do NOT modify `packages/excalidraw/actions/manager.tsx` (protected)

Follow `.cursor/rules/actions-module.mdc` and `.cursor/rules/architecture.mdc`.
