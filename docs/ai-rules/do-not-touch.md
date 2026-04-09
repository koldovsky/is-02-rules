# Do Not Touch Without Clear Need

- `scripts/` release and build scripts.
- Firebase or environment-related wiring unless the task is explicitly about collaboration, hosting, or storage.
- Version stamping and release flows.
- Large editor hot paths like `packages/excalidraw/components/App.tsx` unless the task really lands there.
- Cross-package boundaries just to make a small change faster.

If one of these areas must change, keep the diff narrow and document why.
