# Conventions

- Follow the existing TypeScript and React style in the touched folder instead of introducing a new pattern.
- Keep imports ordered and prefer separate `type` imports; the root ESLint config enforces this.
- Do not import directly from `jotai`; use `app-jotai` or `editor-jotai`.
- Inside `packages/excalidraw`, avoid importing through the package barrel. Use direct relative imports.
- Reuse existing naming patterns for actions, tests, helpers, and scene/element modules.
- Prefer focused edits over broad rewrites.
