# Test Package

Run tests for a specific package in the monorepo.

## Commands

### Test specific package

```bash
yarn vitest packages/<package-name>
```

### Test excalidraw package (main)

```bash
yarn test:app packages/excalidraw
```

### Test with watch mode

```bash
yarn test:app packages/excalidraw --watch
```

### Test a specific file

```bash
yarn test --run packages/excalidraw/tests/history.test.tsx
```

## Available packages

- `common` — Shared utilities
- `element` — Element definitions and operations
- `excalidraw` — Main editor package
- `math` — Math utilities
- `utils` — General utilities

## When to use

- After changing code in a specific package
- For faster feedback than running all tests
- When debugging a failing test in isolation
