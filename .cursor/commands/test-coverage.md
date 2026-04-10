---
description: "Run tests with coverage and highlight files below project thresholds"
---

Run test coverage for the selected file or $ARGUMENTS, or the whole monorepo if nothing is specified:

1. Run `yarn test --coverage` and capture the output
2. Check results against the configured thresholds from `vitest.config.mts`:
   - Lines: 60%
   - Branches: 70%
   - Functions: 63%
   - Statements: 60%
3. List files below threshold ordered by worst coverage first
4. For each failing file show: current %, threshold %, and number of uncovered lines/branches
5. If all thresholds pass, confirm coverage is green and show the overall summary
