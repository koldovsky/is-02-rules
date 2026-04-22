---
description: "Review local changes against project rules before committing"
---

Review my current local changes (staged + unstaged) for rule compliance. Focus: $ARGUMENTS

1. List changed files: `git status --short` and `git diff --stat`
2. Read each changed file and the corresponding diff
3. Check every change against `.cursor/rules/`:
   - `architecture.mdc` — no forbidden libs, state via `actionManager` only
   - `code-conventions.mdc` — named exports, no `any`, no default exports, props naming
   - `protected-files.mdc` — flag any edits to protected files
   - `security.mdc` — no `eval`, no `innerHTML`, safe URLs, no secrets
   - `testing.mdc` — tests colocated, no `.only` / `.skip`
   - `actions-module.mdc` (if actions changed) — pure `perform`, correct `commitToHistory`
4. Check `AGENTS.md` for any project-wide guardrails
5. Produce a summary with:
   - Violations (file + line + rule broken)
   - Suggested fixes (concrete, minimal)
   - A `go / no-go` verdict for committing

Do NOT run `git commit` — review only.
