# security

- Never commit secrets, tokens, or credentials.
- Treat all external input as untrusted and validate/sanitize it.
- Prefer least-privilege settings for config changes.
- Upgrade vulnerable dependencies with minimal blast radius.

## How to verify

```zsh
git --no-pager grep -nE "(api[_-]?key|secret|token|password)" -- ':!yarn.lock'
```

- Ensure no new sensitive literals were introduced.
