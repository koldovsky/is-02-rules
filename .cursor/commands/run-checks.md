---
description: "Run the full pre-commit check suite (typecheck, lint, prettier, tests)"
---

Run the full project quality gate and fix any failures.

1. Typecheck: `yarn test:typecheck`
2. Lint: `yarn test:code` (auto-fix with `yarn fix:code` if safe)
3. Formatting: `yarn test:other` (auto-fix with `yarn fix:other` if safe)
4. Unit tests: `yarn test:app --watch=false`
5. Or run everything at once: `yarn test:all`

If any step fails:

- Report the failing file(s) and error(s) first — do NOT silently fix
- Apply minimal fixes that follow `.cursor/rules/` (no `any`, no `@ts-ignore`, no protected-file edits)
- Re-run the failing step until it passes
- Finally re-run `yarn test:all` to confirm the whole gate is green
