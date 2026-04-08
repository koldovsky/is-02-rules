# packages-element-math

- Keep `packages/element` and `packages/math` changes bounded and benchmark-aware.
- Prefer low-allocation implementations in geometry/math hotspots.
- Use shared types from `packages/math/src/types.ts` (`Point` for coordinates).
- Add tests for edge cases and precision-sensitive operations.

## How to verify

```zsh
yarn --cwd ./packages/math test
yarn --cwd ./packages/element test
```

- Run targeted tests for changed geometry paths if available.
