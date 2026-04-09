# Agents.md

## Environment

- **Node:** `>=18.0.0` (see root `package.json` `engines`)
- **Package manager:** **Yarn Classic** (root `packageManager`; workspaces)
- Run documented scripts from the **repository root** unless a script uses `yarn --cwd <path>`

## Project Structure

Excalidraw is a **monorepo** with a clear separation between the core library and the application:

- **`packages/excalidraw/`** - Main React component library published to npm as `@excalidraw/excalidraw`
- **`excalidraw-app/`** - Full-featured web application (excalidraw.com) that uses the library
- **`packages/`** - Core packages: `@excalidraw/common`, `@excalidraw/element`, `@excalidraw/math`, `@excalidraw/utils`
- **`examples/`** - Integration examples (NextJS, browser script)

## Development Workflow

1. **Package development:** Work in `packages/*` for editor features
2. **App development:** Work in `excalidraw-app/` for app-specific features
3. **Before committing:** Run `yarn test:update` (updates Vitest snapshots) and ensure `yarn test:typecheck` passes
4. **Broader checks:** `yarn test:all` runs typecheck, ESLint, Prettier, and app tests (non-watch)

## Running Locally

| Goal | Command (from repo root) |
|------|---------------------------|
| Dev app (Vite) | `yarn start` |
| Production-like local serve | `yarn start:production` |
| Script-in-browser example | `yarn start:example` (builds packages first) |

Use the URL printed in the terminal (do not assume a fixed port).

## Development Commands

```bash
yarn test:typecheck   # TypeScript (`tsc`)
yarn test:update      # Vitest with snapshot updates, no watch
yarn test:all         # Full CI-style suite (typecheck, lint, prettier, tests)
yarn fix              # Prettier write + ESLint --fix
```

## Cursor / AI Notes

Project-specific rules live under **`.cursor/rules/`**. In particular:

- **`do-not-touch.mdc`** — paths that affect file format, rendering, actions, or core types; ask for explicit approval before editing those files
- **`serving-and-running.mdc`** — Yarn, root scripts, and how to run the app
- **`conventions.mdc`**, **`architecture-constraints.mdc`** — style and layering expectations

## Architecture Notes

### Package System

- Uses Yarn workspaces for monorepo management
- Internal packages use path aliases (see `vitest.config.mts`)
- Build system uses esbuild for packages, Vite for the app
- TypeScript throughout with strict configuration
