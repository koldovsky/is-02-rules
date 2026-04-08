# packages-element-math

- Keep `packages/element` and `packages/math` changes minimal and benchmark-aware.
- Prefer low-allocation, high-throughput paths for geometry/math code.
- Use shared types from `packages/math/src/types.ts` (use `Point` type where applicable).
- Add tests for numeric edge cases and precision-sensitive logic.

