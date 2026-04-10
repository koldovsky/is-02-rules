---
description: Blueprint command that generates one standard React component package output
---

# generate-component

Generate exactly one component blueprint for `$ARGUMENTS` using this fixed pattern.

## Input contract
- `$ARGUMENTS` must be a single PascalCase component name (example: `UserProfileCard`)
- Default target path: `packages/<target>/src/components/<Name>/`
- If target package is not provided, ask once: `Which package under packages/ should I use?`

## Mandatory file blueprint
1. `index.tsx` with:
   - `type <Name>Props = {}` (or provided props)
   - `export const <Name> = (...) => ...`
2. `<Name>.test.tsx` with one render test and one props behavior test
3. `index.ts` re-export: `export * from './index';`
4. parent barrel update (only if parent index exists)

## Implementation rules
1. Follow existing patterns from nearest sibling component directory.
2. Use TypeScript only.
3. Use named export only (no default export).
4. Do not add unrelated refactors.
5. Keep component stateless unless explicitly requested.

## Required response blueprint
Return these exact sections in order:
1. `Created Files`
2. `Updated Files`
3. `Why This Shape`
4. `Verification Commands`
5. `Copy/Paste Usage`

## Verification commands
- `yarn lint`
- `yarn test <Name>`
