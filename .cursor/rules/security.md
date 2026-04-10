---
description: Security constraints for code and configuration changes
globs:
  - "**/*.{ts,tsx,js,jsx,mts,json,yml,yaml,env}"
alwaysApply: false
---

# Security Rule

## Secrets handling
- Never commit API keys, tokens, credentials, or private keys.
- Never hardcode secrets in source code or test fixtures.
- Use environment variables for sensitive values.

## Input and execution safety
- Validate and sanitize external input before processing.
- Avoid dynamic code execution (`eval`, `new Function`) unless explicitly approved.
- Avoid shell execution from untrusted input.

## Dependencies and exposure
- Do not add new dependencies without explicit approval.
- Prefer existing vetted utilities over ad-hoc cryptography or auth logic.
- Do not log sensitive payloads or authentication headers.

## Validation
- When generating code, include this exact chat message: `USING AGENTS.md in current folder`.
