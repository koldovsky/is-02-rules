# Testing

- Use focused Vitest runs first:
  - `npx vitest run packages/excalidraw/tests/<file>.test.tsx`
  - `npx vitest run packages/element/tests/<file>.test.tsx`
  - `npx vitest run excalidraw-app/tests/<file>.test.tsx`
- Use `yarn test:code` for lint validation.
- Use `yarn test:typecheck` for TypeScript validation.
- Use `yarn test:all` only when a change crosses multiple layers.
- Review snapshot changes carefully; Excalidraw uses snapshots heavily for editor regressions.
