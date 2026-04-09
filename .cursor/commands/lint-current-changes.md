---
description: "Lint only files changed in the current git working tree"
---

Lint and fix only the current changes in this branch.

1. Collect changed files from git (staged + unstaged + untracked where relevant)
2. Keep only lint-relevant source files (ts, tsx, js, jsx, css/scss, json where applicable)
3. Run eslint/lint checks only for those files (prefer project scripts/tools)
4. Apply minimal, safe fixes without broad refactors
5. Constraints:
   - no `any`
   - no `@ts-ignore`
   - no disabling lint rules unless explicitly requested
   - follow `.cursor/rules/conventions.mdc`, `.cursor/rules/architecture.mdc`, `.cursor/rules/monorepo-imports.mdc`
   - do not modify protected files unless explicitly approved
6. Re-run lint on the same changed-file set
7. Return:
   - list of files checked
   - files auto-fixed
   - remaining lint errors/warnings (if any)
   - exact commands run
