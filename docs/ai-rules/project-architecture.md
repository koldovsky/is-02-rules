# Project Architecture

- `excalidraw-app/` is the hosted app shell. It owns collaboration, sharing, app-level state, and app-specific tests.
- `packages/excalidraw/` is the reusable editor package published as `@excalidraw/excalidraw`.
- `packages/element/` owns geometry, selection, binding, transforms, resize, and many canvas semantics.
- `packages/common/`, `packages/math/`, and `packages/utils/` provide shared helpers used by the editor and app.
- `examples/` contains example integrations rather than core product logic.
- `vitest.config.mts` aliases workspace packages to source so tests run against local code.

Use the module that already owns the behavior instead of duplicating logic in a higher layer.
