# Excalidraw Package Tests

This folder contains editor-facing regression, interaction, export, history, restore, and snapshot tests for the reusable package.

## Guidance

- Update the nearest existing test before creating a brand-new broad test file.
- Prefer focused assertions over widening snapshots unless the UI structure really changed.
- Keep helpers in `helpers/` or fixtures in `fixtures/` reusable rather than inlining complex setup repeatedly.
- If export, restore, or history behavior changes, test that exact path explicitly.

## How to verify

- Run the changed file with `npx vitest run packages/excalidraw/tests/<file>.test.tsx`.
- If a data or restore path changed, also run `npx vitest run packages/excalidraw/tests/data/restore.test.ts`.
