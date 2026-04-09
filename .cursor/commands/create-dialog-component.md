---
description: "Create an accessible dialog component with TypeScript and tests"
---

Create a new dialog component from: $ARGUMENTS

Goal:
- Generate a production-ready, accessible React dialog component aligned with this repository's conventions.

Steps:
1. Parse `$ARGUMENTS`:
   - infer component name (PascalCase), target directory, and optional options (e.g. with/without footer)
2. Inspect nearby dialog/modal patterns in the same package before generating files
3. Create component files (colocated):
   - `{Name}.tsx`
   - `{Name}.scss` (or the local styling pattern used in that directory)
   - `{Name}.test.tsx`
4. Component requirements:
   - functional component with strict TypeScript props interface `{Name}Props`
   - named export
   - controlled visibility API (`isOpen`, `onClose`) unless surrounding patterns dictate equivalent naming
   - dialog semantics and accessibility:
     - `role="dialog"` (or `alertdialog` when appropriate)
     - `aria-modal="true"`
     - proper labelling (`aria-labelledby` / `aria-label`)
     - close on `Escape` if consistent with existing patterns
     - focus handling following existing project approach (do not invent a new global pattern)
   - no hardcoded user-facing strings; use i18n keys + `t()` / `<Trans />`
5. Testing requirements (Vitest + React Testing Library):
   - renders when open
   - does not render (or is hidden) when closed
   - invokes `onClose` via close action (and Escape if implemented)
   - uses accessible queries (`screen.getByRole`, labels/text via i18n-aware expectations)
   - use `vi` for mocks (no `jest.*`)
6. Validate imports and architecture constraints:
   - follow monorepo import rules and local package conventions
   - no new state libraries or architectural patterns
   - do not modify protected files unless explicitly approved
7. Run verification:
   - `yarn test:code`
   - `yarn test:typecheck`
   - run targeted test for the new dialog test file when possible
8. Return:
   - files created/updated
   - key API decisions
   - any follow-up integration points

Hard constraints:
- No `any`
- No `@ts-ignore`
- No disabling lint/type rules unless explicitly requested
- Follow:
  - `.cursor/rules/conventions.mdc`
  - `.cursor/rules/testing.mdc`
  - `.cursor/rules/i18n.mdc`
  - `.cursor/rules/architecture.mdc`
  - `.cursor/rules/monorepo-imports.mdc`
