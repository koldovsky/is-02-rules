---
description: Blueprint command for deterministic behavior-preserving refactors
---

# refactor

Refactor exactly the file or symbol in `$ARGUMENTS` with zero behavior change and compile-safe output.

## Input contract
- `$ARGUMENTS` format: `<path-or-symbol> | <goal>`
- Example: `packages/core/src/math.ts | split parse/validate logic`
- If ambiguous, ask one clarifying question and proceed.

## Mandatory refactor blueprint
1. Preserve all external signatures and exports.
2. Extract at most 2 helper functions per run.
3. Rename only identifiers directly tied to readability.
4. Keep diff scoped to one module unless tests require updates.
5. Add/update tests only around touched behavior.

## Execution steps
1. Read the current implementation and identify readability/code-smell issues.
2. Check `.cursor/rules/` before applying edits.
3. Apply minimal refactor:
   - extract reusable logic
   - simplify conditionals
   - improve naming
   - tighten local types
4. Verify code compiles and behavior is unchanged.

## Non-negotiable constraints
- No feature additions.
- No dependency changes.
- No formatting-only mass edits.
- No `@ts-ignore` and no new `any` types.
- Do not modify protected files from `do-not-touch` rule.

## Required response blueprint
Return these exact sections in order:
1. `Refactor Scope`
2. `Behavior Guarantees`
3. `Changed Files`
4. `Risk Check`
5. `Verification Commands`

## Verification commands
- `yarn lint <touched-path>`
- `yarn test <related-test-file>`
