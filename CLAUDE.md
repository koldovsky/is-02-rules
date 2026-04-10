# CLAUDE

## Purpose
Cross-tool contributor guide mirroring project rules and expectations.

## Working principles
- Respect package boundaries and existing architecture.
- Make minimal, targeted changes with clear rationale.
- Prioritize secure defaults and avoid leaking secrets.
- Add or update tests when behavior changes.

## Required checks
- `yarn lint`
- `yarn typecheck`
- `yarn test` (or focused tests for changed scope)

## High-value commands
- `/generate-component`
- `/refactor`
- `/analyze-error`

## Sensitive paths
- `.github/workflows/**`
- `firebase-project/**`
- `Dockerfile`
- `docker-compose.yml`
- `yarn.lock`
