---
description: "Generate a new React component with tests"
---

Create a React component named $ARGUMENTS:

1. Create the component file following project conventions
2. Define a TypeScript props interface: `{Name}Props`
3. Use functional component with hooks
4. Use named export
5. Create a colocated test file with basic render test
6. Follow the patterns from existing components in the same directory

Check `.cursor/rules/` for architecture and convention constraints. In particular, read and apply:

- `.cursor/rules/conventions.mdc` — component shape, TypeScript, file naming (PascalCase for components, colocated `Name.test.tsx`)
- `.cursor/rules/testing.mdc` — Vitest + `vi`, React Testing Library with `screen` and accessible queries; no `jest.*`
- `.cursor/rules/architecture.mdc` — state via `actionManager` in editor code; no new global stores; canvas/rendering constraints
- `.cursor/rules/i18n.mdc` — user-visible strings via `en.json` / `t()` / `<Trans />` where applicable
- `.cursor/rules/monorepo-imports.mdc` — cross-package alias imports

Place new files in the directory the user is working in (or the path they specify); infer `{Name}` from `$ARGUMENTS` (strip path/extension if given).
