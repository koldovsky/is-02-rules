# AGENTS.md — Excalidraw Monorepo

## Prerequisites

- **Node.js:** >= 18.0.0
- **Package manager:** Yarn 1.22.22 (classic)
- **TypeScript:** 5.9.3
- **Test runner:** Vitest 3.0.6

## Project Overview

Excalidraw is an open-source virtual hand-drawn style whiteboard. Collaborative and end-to-end encrypted.

**Key characteristics:**

- Canvas-based infinite whiteboard with hand-drawn aesthetics
- Real-time collaboration support
- End-to-end encryption for shared sessions
- PWA support with offline functionality
- Monorepo structure with multiple publishable packages

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build tool:** Vite 5.0.12
- **Testing:** Vitest with jsdom + canvas-mock
- **State management:** Jotai (atomic state management)
- **Linting:** ESLint with custom @excalidraw config
- **Formatting:** Prettier with custom @excalidraw config
- **Package manager:** Yarn workspaces

## Architecture

### Monorepo Structure

```
is-02-rules/
├── excalidraw-app/          # Main application (excalidraw.com)
├── packages/
│   ├── common/              # Shared utilities
│   ├── element/             # Element definitions and operations
│   ├── excalidraw/          # Main editor package (published to npm)
│   ├── math/                # Math utilities
│   └── utils/               # General utilities
├── examples/                # Usage examples
└── dev-docs/                # Developer documentation
```

### Package Dependencies

```
math (no deps)
  ↓
common (may use math)
  ↓
element (uses common, math)
  ↓
excalidraw (uses all packages)
  ↓
excalidraw-app (uses excalidraw)
```

### Key Architectural Patterns

- **Element system:** All whiteboard objects are elements with common base type
- **Scene:** Central state container for all elements and app state
- **Renderer:** Canvas-based rendering with rough.js for hand-drawn effect
- **History:** Immutable snapshots for undo/redo
- **Collaboration:** Socket.io-based with end-to-end encryption

## Commands (run from repository root)

### Development

```bash
yarn start              # Start dev server (excalidraw-app)
yarn start:production   # Start production build locally
yarn start:example      # Build packages and start example
```

### Build

```bash
yarn build              # Build for production
yarn build:app          # Build application
yarn build:packages     # Build all packages
yarn build:common       # Build common package
yarn build:math         # Build math package
yarn build:element      # Build element package
yarn build:excalidraw   # Build excalidraw package
```

### Test

```bash
yarn test               # Run tests in watch mode
yarn test:app           # Run Vitest for excalidraw package
yarn test:all           # Run all checks (typecheck, lint, prettier, tests)
yarn test:typecheck     # TypeScript type checking
yarn test:code          # ESLint
yarn test:other         # Prettier formatting check
yarn test:update        # Update snapshots
yarn test:coverage      # Run with coverage
```

### Fix

```bash
yarn fix                # Fix all auto-fixable issues
yarn fix:code           # Fix ESLint issues only
yarn fix:other          # Fix Prettier issues only
```

### Clean

```bash
yarn rm:build          # Remove build artifacts
yarn rm:node_modules   # Remove all node_modules
yarn clean-install     # Clean install (rm node_modules + install)
```

## Conventions

### File Structure

- Tests colocated with source: `component.tsx` + `component.test.tsx`
- Utilities in `packages/common/src/` for shared code
- Element logic in `packages/element/src/`
- Canvas/rendering logic in `packages/excalidraw/src/renderer/`

### Code Style

- Functional components only
- Explicit Props interfaces for all components
- Use `interface` for extensible shapes, `type` for unions
- Avoid `any` — use generics or `unknown` with type guards
- Use optional chaining (`?.`) and nullish coalescing (`??`)

### Testing

- Colocate tests with source code
- Use helpers from `packages/excalidraw/tests/helpers/`
- Update snapshots only intentionally: `yarn test:update`
- Run `yarn test:all` before PR

### Git

- Husky pre-commit hooks run lint-staged
- Prettier and ESLint fix on commit
- All checks must pass in CI

## Do-Not-Touch/Constraints

- **Build order:** Always build dependencies before dependent packages
- **Import style:** Use `@excalidraw/<package>` for cross-package imports, never relative paths
- **Element mutations:** Always use `mutateElement()` or `newElementWith()` — never direct assignment
- **Canvas:** Don't manipulate canvas directly outside the scene controller
- **Security:** Never use `eval()`, `new Function()`, or unescaped HTML

## Cursor Project Rules

Located in `.cursor/rules/`:

- `testing.mdc` — Vitest testing conventions
- `typescript-conventions.mdc` — TypeScript patterns
- `monorepo-structure.mdc` — Package organization
- `excalidraw-package.mdc` — Main package specific rules
- `react-components.mdc` — React patterns
- `security.mdc` — Security guidelines

## Cursor Slash Commands

Located in `.cursor/commands/`:

- `/pr-checks` — Run all PR checks
- `/test-package` — Test specific package
- `/build-package` — Build specific package

## A/B Rule Validation

### Test Scenario: TypeScript strict mode enforcement

**Without rule:** AI generates code with implicit `any` types, missing return types, and `ts-ignore` comments.

**With rule:** AI explicitly types all parameters, uses generics over `any`, and follows strict null checks.

**Conclusion:** Rule significantly improves type safety and reduces TypeScript errors.

## Where to Change What

| Task | Location |
| --- | --- |
| Add new shape type | `packages/element/src/` + `packages/excalidraw/src/shapes/` |
| Modify rendering | `packages/excalidraw/src/renderer/` |
| Add keyboard shortcut | `packages/excalidraw/src/actions/` |
| Change UI component | `packages/excalidraw/src/components/` |
| Modify collaboration | `excalidraw-app/src/collab/` |
| Add utility function | `packages/common/src/` or `packages/utils/src/` |
| Fix math operations | `packages/math/src/` |
| Update tests | Next to source file or `packages/excalidraw/tests/` |

## Verification Checklist (Acceptance)

- [ ] `yarn test:all` passes
- [ ] `yarn build` succeeds
- [ ] TypeScript strict mode compliance
- [ ] Tests colocated or in appropriate `tests/` directory
- [ ] No new eslint warnings
- [ ] Cross-package imports use `@excalidraw/<package>` format
- [ ] Element mutations use `mutateElement()` or `newElementWith()`
