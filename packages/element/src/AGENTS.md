# Element Source

This folder owns geometry, transforms, resize, binding, selection, and many low-level element semantics. Small mistakes here can ripple across the editor.

## Guidance

- Keep changes narrowly scoped to the element behavior you are fixing.
- Preserve existing selection, resize, arrow-binding, and transform semantics unless the task explicitly changes them.
- Avoid moving app-shell or UI logic into this folder.
- Prefer existing helpers and types over inventing a parallel geometry path.

## How to verify

- Run the closest file in `packages/element/tests/`.
- If the change affects editor-visible behavior, also run the nearest `packages/excalidraw/tests/` interaction test.
