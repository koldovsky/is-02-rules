---
description: Code conventions for components, utilities, and tests
globs:
  - "packages/**/*.{ts,tsx,js,jsx,mts}"
  - "excalidraw-app/**/*.{ts,tsx,js,jsx,mts}"
alwaysApply: false
---

# Conventions Rule

## Components
- Functional components only; no class components.
- Use named exports only; no default exports.
- Keep one component per file unless pattern in that folder differs.
- Colocate tests with implementation (`<Name>.test.tsx`).

## TypeScript
- Do not introduce new `any` types.
- Do not use `@ts-ignore`.
- Prefer `type` for simple shapes and utility composition.
- Use `import type` for type-only imports.

## File and naming rules
- Keep files focused on one responsibility.
- Use PascalCase for React component names.
- Use camelCase for local variables and functions.
- Avoid broad index barrels that expose private helpers.

## Refactor expectations
- Preserve behavior unless task explicitly requests behavior changes.
- Keep diffs minimal and avoid unrelated cleanup.
- Match local folder patterns before introducing a new pattern.

## Validation
- When generating code, include this exact chat message: `USING AGENTS.md in current folder`.
