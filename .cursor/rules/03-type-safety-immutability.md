# Rule: Type Safety & Immutability

## Context
Excalidraw uses TypeScript strictly to prevent runtime errors and enable safe refactoring. State is immutable to ensure predictable updates.

## Requirement
- Use strict TypeScript mode (`strict: true` in tsconfig.json)
- Always use `const` and `readonly` for immutable data
- Use `Point` type from `packages/math/src/types.ts` instead of `{ x, y }`
- Never use `any` type - use `unknown` or proper interfaces
- Use optional chaining (`?.`) and nullish coalescing (`??`)
- Avoid type assertions (`as`) when possible - fix the actual type instead
- Use discriminated unions for complex state

## Verification Section
To verify this rule is followed:
1. **Type Checking**: Run `yarn tsc` and ensure zero errors/warnings
2. **Import Point Type**: Verify `packages/math/src/types.ts` is imported when needed
3. **Const Usage**: Search for `let ` or `var ` outside of loops - should use `const`
4. **Readonly Props**: Verify component Props and state use `readonly` where applicable
5. **No 'any' Type**: Run grep search for `: any[^a-z]` in `.ts` files, should find none
6. **Optional Chaining**: Verify usage of `?.` and `??` instead of null checks

## Example
```typescript
// ✓ Good
import { Point } from 'packages/math/src/types';

interface DrawElement {
  readonly id: string;
  readonly position: Point;
  readonly locked: boolean;
}

const updateElement = (element: DrawElement, delta: Point): DrawElement => ({
  ...element,
  position: {
    x: element.position.x + delta.x,
    y: element.position.y + delta.y,
  },
});

const value = input?.data?.points?.[0] ?? defaultPoint;

// ✗ Bad
const el: any = { x: 10, y: 20 }; // Should be Point type
let mutablePos = el.position; // Should be const
const val = input && input.data && input.data.points && input.data.points[0];
```
