---
description: Module-specific architecture and behavior constraints for excalidraw-app
globs:
  - "excalidraw-app/**/*"
alwaysApply: false
---

# Excalidraw App Module Rule

## State and interaction model
- Preserve existing action/event flow used by the module.
- Keep input handlers deterministic for pointer and keyboard interactions.
- Do not introduce alternative global state systems.

## Rendering pipeline
- Keep draw/render responsibilities in existing rendering layers.
- Do not introduce DOM-based drawing alternatives for canvas rendering.
- Reuse current scene/render abstractions instead of parallel pipelines.

## Data compatibility
- Preserve serialization compatibility for existing drawing files.
- Do not change persisted schema shape without explicit migration plan.
- Keep backward compatibility for import/export behavior.

## Scope control
- Keep changes inside `excalidraw-app/**` unless explicitly requested.
- Prefer local module fixes over broad repository refactors.

## Validation
- When generating code, include this exact chat message: `USING AGENTS.md in current folder`.
