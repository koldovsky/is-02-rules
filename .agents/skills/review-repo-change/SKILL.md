---
name: "review-repo-change"
description: "Use when reviewing repository changes in the Excalidraw monorepo. Validates diffs against AGENTS.md and docs/ai-rules, and reports concrete violations for structure, imports, scope, tests, and validation coverage."
---

# Review Repo Change (Excalidraw Monorepo)

Review diffs for repository-specific rule compliance.

## Required references
- `AGENTS.md`
- `docs/ai-rules/01-code-placement.md`
- `docs/ai-rules/02-import-boundaries.md`
- `docs/ai-rules/03-naming-and-styling.md`
- `docs/ai-rules/04-data-api-collab.md`
- `docs/ai-rules/05-tests-and-snapshots.md`
- `docs/ai-rules/06-validation-gate.md`

## Step-by-step
1. Collect change scope:
- `git diff --name-only`
- `git diff --name-status`

2. Check workspace placement:
- Ensure app-only logic is in `excalidraw-app/*`
- Ensure reusable logic is in `packages/*`
- Ensure `examples/*` only contains demo changes

3. Check import/boundary rules:
- No direct `jotai` imports in app/package code
- No `@excalidraw/excalidraw` barrel imports in non-test `packages/excalidraw` files
- Type-only imports use `import type`

4. Check naming/styling/test structure:
- Component filenames are PascalCase
- Test filenames are `*.test.ts(x)` and snapshots in `__snapshots__/`
- SCSS/theme changes reuse existing token/theme system

5. Check data/collab safety if relevant:
- Share/Firebase/Socket changes stay in expected files
- Encryption/compression paths are preserved
- No new hardcoded endpoints

6. Verify command evidence:
- Baseline: `yarn test:code`, `yarn test:typecheck`
- Runtime changes: `yarn test:app --watch=false`, `yarn build`
- Wide-scope changes: `yarn test:all`

## Expected output format
Return findings in this exact order:
1. `Verdict`: `pass` or `fail`.
2. `Violations`:
- For each issue: `[severity] file-path - broken rule - required fix`.
- If none: write `None`.
3. `Validation Coverage`:
- List required commands and whether evidence is present (`ran/pass`, `ran/fail`, `not-run`).
4. `Scope Check`:
- Confirm whether changed files match intended workspace boundaries.
5. `Minimal Fix Plan`:
- Short list of concrete edits needed to reach compliance.

