---
description: Blueprint command for one error analysis output with fixed structure
---

# analyze-error

Analyze exactly one failing case from `$ARGUMENTS` and produce one root-cause report.

## Input contract
- `$ARGUMENTS` format: `<error-snippet> | <command-or-runtime-context>`
- Example: `TypeError: x is undefined | yarn test packages/core`
- If stack trace is missing, ask for it once before proceeding.

## Mandatory investigation blueprint
1. Capture failing symptom in one sentence.
2. Locate first actionable frame in stack trace/log.
3. Identify root cause category:
   - null/undefined access
   - wrong type/shape
   - async timing/race
   - bad import/export
   - config/env mismatch
4. Propose smallest fix that addresses only the identified cause.
5. Validate with one targeted command plus one safety command.

## Required response blueprint
Return these exact sections in order:
1. `Failing Symptom`
2. `Root Cause`
3. `Minimal Fix`
4. `Files To Change`
5. `Verification`
6. `Regression Risk`

## Verification commands
- targeted repro command (must pass)
- `yarn lint` on touched scope
