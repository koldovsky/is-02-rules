---
description: "Run ESLint across the monorepo and surface violations grouped by rule"
---

Run a lint check on the selected file or $ARGUMENTS, or the whole monorepo if nothing is specified:

1. Run `yarn lint` and capture the output
2. Group errors by ESLint rule name (e.g. `consistent-type-imports`, `no-restricted-imports`)
3. For each violation show the file path, line number, and the offending code
4. Suggest a one-line fix for each violation
5. If there are no errors, confirm the codebase is clean
