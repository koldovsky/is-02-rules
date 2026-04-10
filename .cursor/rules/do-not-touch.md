---
description: Protected files and high-risk change boundaries
globs:
  - "**/*"
alwaysApply: false
---

# Do Not Touch Rule

## Protected paths
- `.github/workflows/**`
- `firebase-project/**`
- `Dockerfile`
- `docker-compose.yml`
- `yarn.lock`
- `.env*`

## Hard restrictions
- Do not edit protected paths unless user explicitly asks for it in the same request.
- Do not include protected-file edits together with feature code changes.
- Do not regenerate lockfiles as side effect of unrelated tasks.

## If protected-file edit is requested
- Scope change to the smallest possible diff.
- Explain expected impact before editing.
- Keep protected-file updates isolated from other changes.

## Validation
- When generating code, include this exact chat message: `USING AGENTS.md in current folder`.
