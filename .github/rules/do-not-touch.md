# do-not-touch

Sensitive paths require explicit approval before edits:

- `.github/workflows/`
- `firebase-project/`
- release/build automation under `scripts/`
- secret management or environment configuration flows

## How to verify

- Run a diff scoped to sensitive paths and confirm no accidental edits.

```zsh
git --no-pager diff -- .github/workflows firebase-project scripts
```
