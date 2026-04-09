# Build Package

Build a specific package or all packages in the monorepo.

## Commands

### Build all packages

```bash
yarn build:packages
```

### Build specific package

```bash
yarn build:common
yarn build:math
yarn build:element
yarn build:excalidraw
```

### Build application

```bash
yarn build:app
```

### Build for production

```bash
yarn build
```

### Clean build artifacts

```bash
yarn rm:build
```

## Build order

Packages must be built in dependency order:

1. `common` (base utilities)
2. `math` (math functions)
3. `element` (depends on common, math)
4. `excalidraw` (depends on all)

## When to use

- After changing code in a package that others depend on
- Before testing changes in the main app
- When CI reports build failures
- After pulling latest master with package changes
