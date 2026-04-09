# Rule: Final Validation Gate

## Purpose
Require the repository's actual validation commands before finalizing changes.

## Requirements
- MUST run `yarn test:code` and `yarn test:typecheck` for every change.
- MUST run `yarn test:app --watch=false` and `yarn build` when runtime behavior changed.
- MUST run `yarn test:all` for cross-package or wide-scope changes.
- MUST confirm final diff only contains intended files.

## Examples (if applicable)
- Baseline: `yarn test:code`, `yarn test:typecheck`
- Runtime: `yarn test:app --watch=false`, `yarn build`
- Full scope: `yarn test:all`

## How to verify (REQUIRED)
1. Run baseline checks.
```bash
yarn test:code
yarn test:typecheck
```
2. If runtime behavior changed, run runtime checks.
```bash
yarn test:app --watch=false
yarn build
```
3. If multiple packages/folders were changed, run full suite.
```bash
yarn test:all
```
4. Print final changed file list.
```bash
git diff --name-only
```
5. Violation = any failed command or unintended files in the final diff.
