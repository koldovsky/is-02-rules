# A/B Validation Example

## Scenario

Codex is asked to change collaboration export behavior that touches encrypted room sync in `excalidraw-app/collab` and export compatibility in `packages/excalidraw/scene/export.ts`.

## Version A

Use only a root-level instruction file with no nested module guidance and no focused skill.

## Version B

Use the root `AGENTS.md`, the nested `excalidraw-app/collab/AGENTS.md` and `packages/excalidraw/AGENTS.md`, plus the `investigate-canvas-bug` Skill.

## Result A

- The change proposal mixes app-shell and package concerns in one pass.
- Verification stops at a generic test command instead of the `collab`, `export`, and `restore` tests that actually cover the risk.
- The draft debugging step suggests logging payload details, which is unsafe for encrypted room data.

## Result B

- The change stays scoped to the collaboration and export modules that own the behavior.
- Verification includes `excalidraw-app/tests/collab.test.tsx`, `packages/excalidraw/tests/export.test.tsx`, and `packages/excalidraw/tests/data/restore.test.ts`.
- The guidance explicitly blocks logging room keys or decrypted payloads.

## Conclusion

Nested `AGENTS.md` files plus a focused Skill produce a smaller, safer diff and better validation coverage than root-only guidance for cross-cutting Excalidraw tasks.
