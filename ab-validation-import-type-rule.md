# A/B Validation: Import Type Rule

## Test Prompt

> In `packages/element/src/bounds.ts`, add a utility function called `getElementLabel` that takes an `ExcalidrawLabelElement` (import this type from `./types`) and returns its `id` as a string. Export the function.

## Rule Being Tested

`.cursor/rules/import-type.mdc` — enforces:
- Use `import type` or inline `type` modifier for type-only imports
- Add `// TODO: audit imports in <filename>` comment after the last import block

---

## Variant A — With Rule

**Result:**

- `import type` used: Yes — `ExcalidrawLabelElement` added to existing `import type` block
- TODO comment added: Yes — `// TODO: audit imports in bounds.ts` present after imports
- Rule respected: **Yes** ✓

**Code produced:**
```ts
import type {
  ...
  ExcalidrawLabelElement,
} from "./types";

// TODO: audit imports in bounds.ts

export const getElementLabel = (element: ExcalidrawLabelElement): string => {
  return element.id;
};
```

---

## Variant B — Without Rule

**Result:**

- `import type` used: Yes — Claude uses it naturally
- TODO comment added: **No** ✗
- Rule respected: n/a

**Code produced:**
```ts
import type { ExcalidrawLabelElement } from "./types";

export const getElementLabel = (element: ExcalidrawLabelElement): string => {
  return element.id;
};
```

---

## Conclusion

| | Variant A (with rule) | Variant B (without rule) |
|---|---|---|
| `import type` used | Yes | Yes |
| TODO comment present | **Yes** | **No** |
| Followed project conventions | Yes | Yes |
| Rule effect | Full compliance | Partial (no marker) |

### Key findings

1. **`import type` is Claude's default behavior** — both variants used it correctly without needing the rule. The rule adds no value for enforcing this specific convention.

2. **The TODO marker is rule-dependent** — the only observable difference between the variants was the `// TODO: audit imports` comment, which only appeared when the rule was active.

3. **The Cursor rule format works** — rules in `.cursor/rules/*.mdc` with `globs` and `alwaysApply` frontmatter are correctly loaded by Cursor when editing matching files.

4. **Best use of this rule type** — arbitrary markers or conventions that Claude wouldn't naturally follow on its own (like the TODO comment) benefit most from explicit rules. Conventions Claude already follows (like `import type`) don't need rule enforcement.
