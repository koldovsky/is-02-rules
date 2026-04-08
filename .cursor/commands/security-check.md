---
description: "Run a project security check"
---

Perform a security check for this project:

1. Inspect current changes and identify security-sensitive files.
2. Scan for obvious secrets, unsafe patterns, and risky defaults.
3. Review auth, input handling, and data exposure paths in touched code.
4. Check dependencies and scripts for known risky usage.
5. Report findings by severity with file paths and concrete fixes.
6. If no issues are found, state that clearly and note residual risks.

Check `.cursor/rules/` and `AGENTS.md` for project guardrails before suggesting changes.
