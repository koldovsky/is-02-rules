# Performance

- Assume `packages/excalidraw/components/App.tsx`, `renderer/`, `scene/`, `history.ts`, and `packages/element/src/` are hot paths.
- Avoid new per-frame or per-pointer allocations in those areas.
- Prefer local fixes over broad refactors in render-heavy code.
- Do not add heavy dependencies for small editor behavior changes.
- If performance-sensitive behavior changes, run the nearest focused tests and inspect the diff for extra work in loops or render paths.
