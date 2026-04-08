# project-architecture

- Preserve package boundaries under `packages/`.
- Avoid circular dependencies between packages and app layers.
- Keep public APIs stable unless a breaking change is explicitly requested.

## How to verify

```zsh
yarn test:typecheck
yarn test:code
```

- Confirm imports remain one-directional according to existing boundaries.
