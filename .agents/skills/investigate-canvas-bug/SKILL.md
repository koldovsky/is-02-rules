---
name: investigate-canvas-bug
description: Investigate Excalidraw canvas, rendering, export, selection, or serialization bugs with a narrow, test-first workflow. Use when debugging regressions in drawing behavior, element transforms, export output, restore compatibility, or renderer/scene interactions across `packages/excalidraw`, `packages/element`, and nearby tests. Do not use for app-shell-only copy changes, style-only tweaks, or unrelated tooling work.
---

# Investigate Canvas Bug

1. Read `AGENTS.md`, `docs/ai-rules/project-architecture.md`, `docs/ai-rules/testing.md`, and `docs/ai-rules/security.md` if the bug touches collaboration or persistence.
2. Map the bug to its likely owner:
- `packages/element/src/` for geometry, transform, binding, resize, and selection.
- `packages/excalidraw/renderer/` or `scene/` for rendering and export.
- `packages/excalidraw/tests/data/restore.test.ts` for restore or serialization regressions.
- `excalidraw-app/collab/` only if the bug is specifically about sync or room behavior.
3. Reproduce with the closest existing test before adding new abstractions.
4. Keep the fix local and avoid mixing unrelated refactors into the investigation.
5. Verify with focused commands:

```bash
npx vitest run packages/excalidraw/tests/<target>.test.tsx
npx vitest run packages/element/tests/<target>.test.tsx
npx vitest run packages/excalidraw/tests/export.test.tsx
npx vitest run packages/excalidraw/tests/data/restore.test.ts
```
