# A/B Validation

## Task
Add a small UI feature: show a short build SHA badge in the app footer when running in development and when `window.__EXCALIDRAW_SHA__` is available.

## Variant A
- prompt used:
  - "Add a small build SHA label in the footer quickly. Do not use AGENTS.md or skills; just implement it."
- result:
  - A draft implementation approach was produced that added a footer label directly with minimal checks.
- issues:
  - No explicit workspace/rule validation against `AGENTS.md` and `docs/ai-rules/*`.
  - No explicit import-boundary verification step (`jotai`, barrel-import constraints).
  - No structured validation checklist (lint/typecheck/runtime command matrix).
  - Higher risk of style drift (ad-hoc styling and weaker consistency checks).

## Variant B
- prompt used:
  - "Using AGENTS.md and the `generate-feature` skill, implement the same footer build SHA badge while respecting workspace boundaries, naming/import rules, and validation steps."
- result:
  - Implemented in:
    - `excalidraw-app/components/AppFooter.tsx`
    - `excalidraw-app/index.scss`
  - Behavior:
    - Badge renders only when `isDevEnv()` is true and SHA exists.
    - Uses existing app workspace and styling conventions.
  - Rule alignment:
    - Follows app workspace placement (`excalidraw-app/*`).
    - Uses existing imports and naming patterns.
    - Keeps style change within existing SCSS structure.
- improvements:
  - Explicitly followed repository rules from `AGENTS.md` and `docs/ai-rules`.
  - Lower structural risk (correct workspace placement and scoped edits).
  - Better consistency (existing CSS variables/tokens, component pattern).
  - Clearer validation plan (lint/typecheck/runtime checks identified).

## Conclusion
- which approach is better:
  - Variant B.
- why (consistency, correctness, fewer errors):
  - It is more consistent with repository conventions, includes rule-based guardrails, and reduces integration risk by enforcing placement/import/style constraints and explicit validation steps.
