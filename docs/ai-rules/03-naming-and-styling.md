# Rule: Naming, Test, and Styling Conventions

## Purpose
Match existing naming and SCSS conventions used in `excalidraw-app` and `packages/excalidraw`.

## Requirements
- MUST use PascalCase for component files.
- MUST use local module naming style (camelCase or kebab-case) matching sibling files.
- MUST name tests `*.test.ts` or `*.test.tsx`; snapshots stay in `__snapshots__/`.
- MUST colocate feature SCSS with its feature (for app features).
- MUST reuse existing CSS variables/theme classes; do not create parallel theme systems.
- MUST use `packages/excalidraw/css/variables.module.scss` for shared editor tokens.

## Examples (if applicable)
- `excalidraw-app/share/ShareDialog.tsx` + `excalidraw-app/share/ShareDialog.scss`
- `excalidraw-app/index.scss`
- `packages/excalidraw/css/theme.scss`
- `packages/excalidraw/css/variables.module.scss`

## How to verify (REQUIRED)
1. Check new/renamed files.
```bash
git diff --name-status
```
2. Confirm each new filename matches sibling naming style.
3. If styles changed, verify theme/token reuse:
```bash
rg --line-number 'theme--dark|var\\(--' excalidraw-app packages/excalidraw/css
```
4. Run formatting/lint checks.
```bash
yarn test:other
yarn test:code
```
5. Violation = inconsistent filename pattern, duplicated theme token system, or failed command.
