# AGENTS

## Project context

- Repository: Excalidraw monorepo.
- Main areas:
  - `excalidraw-app/` - main web app.
  - `packages/` - shared libraries (`common`, `math`, `element`, `excalidraw`, `utils`).
  - `examples/` - integration and usage examples.
  - `dev-docs/` - documentation site and internal docs.

## Active assistant environment

- Primary assistant: GitHub Copilot (JetBrains workspace).
- Canonical AI guidance file: `.github/copilot-instructions.md`.
- Command docs: `.github/commands/`.
- Rule docs: `.github/rules/`.

## Common commands

```zsh
yarn start
yarn build
yarn test:app --watch=false
yarn test:typecheck
yarn test:code
```

Docs workflow:

```zsh
cd dev-docs
yarn install
yarn start
```

## Architecture notes

- Keep package boundaries explicit; avoid circular dependencies.
- Prefer local changes near feature ownership (avoid broad cross-cutting edits).
- Treat serialized/imported scene data compatibility as a stability contract.

## Coding conventions

- TypeScript-first for new code.
- Favor immutable data (`const`, `readonly`) and small focused components.
- Use optional chaining (`?.`) and nullish coalescing (`??`) where helpful.
- For math-related changes, use shared types from `packages/math/src/types.ts` and prefer `Point`.

## Quality gates

- Minimum local verification before PR:

```zsh
yarn test:typecheck
yarn test:code
yarn test:app --watch=false
```

- Build gate:

```zsh
yarn build
```
