---
name: "generate-feature"
description: "Use when implementing a new component or feature in the Excalidraw monorepo. Enforces workspace placement, import restrictions, naming/styling conventions, and validation steps from AGENTS.md and docs/ai-rules."
---

# Generate Feature (Excalidraw Monorepo)

Create or modify features without breaking repository structure.

## Required references
- `AGENTS.md`
- `docs/ai-rules/01-code-placement.md`
- `docs/ai-rules/02-import-boundaries.md`
- `docs/ai-rules/03-naming-and-styling.md`
- `docs/ai-rules/04-data-api-collab.md`
- `docs/ai-rules/06-validation-gate.md`

## Step-by-step
1. Classify the change target:
- App-only behavior/UI -> `excalidraw-app/*`
- Reusable editor/engine behavior -> `packages/*`
- Example-only demo behavior -> `examples/*`

2. Choose files by existing local pattern:
- Components in matching feature folders (PascalCase `*.tsx`)
- Feature styles colocated as `*.scss`
- Tests in nearest `*.test.ts(x)` location

3. Apply import rules while coding:
- Use configured aliases (`@excalidraw/common|element|excalidraw|math|utils`)
- Do not import `jotai` directly; use `app-jotai` or `editor-jotai`
- In non-test `packages/excalidraw` files, do not import `@excalidraw/excalidraw` barrel
- Use `import type` for type-only imports

4. If changing share/collab/data:
- Keep share flow in `excalidraw-app/data/index.ts`
- Keep Firebase flow in `excalidraw-app/data/firebase.ts`
- Keep socket transport in `excalidraw-app/collab/Portal.tsx`
- Preserve encrypt/decrypt + compress/decompress paths

5. Validate before finalizing:
- `yarn test:code`
- `yarn test:typecheck`
- If runtime changed: `yarn test:app --watch=false` and `yarn build`
- If wide-scope change: `yarn test:all`

## Expected output format
Return:
1. `Summary`: what feature/component was added or changed.
2. `Files Changed`: explicit path list.
3. `Rule Compliance`: short confirmation against AGENTS + relevant `docs/ai-rules/*`.
4. `Validation Run`: commands executed and pass/fail.
5. `Follow-ups`: only concrete remaining tasks (if any).

