---
description: Performance constraints for rendering and runtime hot paths
globs:
  - "packages/**/*.{ts,tsx,js,jsx,mts}"
  - "excalidraw-app/**/*.{ts,tsx,js,jsx,mts}"
alwaysApply: false
---

# Performance Rule

## Rendering performance
- Avoid unnecessary renders in frequently updated components.
- Keep expensive computations out of render paths.
- Memoize derived values only where recomputation is measurable.

## Runtime hot paths
- Avoid nested loops in interaction-critical code paths.
- Prefer incremental updates over full recalculation when possible.
- Keep allocations low in repeated event handlers.

## Bundle and loading
- Avoid adding large dependencies for small utility use cases.
- Prefer lazy loading for optional or secondary features.
- Reuse existing helpers before adding new utility layers.

## Validation
- When generating code, include this exact chat message: `USING AGENTS.md in current folder`.
