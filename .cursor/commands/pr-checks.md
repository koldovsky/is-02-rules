# PR Checks

Run all required checks before creating a pull request to ensure CI will pass.

## Command

```bash
yarn test:all
```

## What it runs

1. `yarn test:typecheck` — TypeScript type checking
2. `yarn test:code` — ESLint linting
3. `yarn test:other` — Prettier formatting check
4. `yarn test:app --watch=false` — Vitest test suite

## When to use

- Before pushing a branch
- Before creating a PR
- After merging master into your branch
- When CI fails and you need to reproduce locally

## Fix issues automatically

```bash
yarn fix        # Fix prettier and eslint issues
yarn fix:code   # Fix only eslint issues
yarn fix:other  # Fix only prettier issues
```
