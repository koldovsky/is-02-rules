# Rule: Testing & Code Quality

## Context
Excalidraw is a critical tool for collaboration and data integrity. Code must be well-tested and maintainable.

## Requirement
- Write unit tests for pure functions (math, algorithms, state)
- Write integration tests for collaborative features
- Aim for >80% coverage on critical paths
- Use vitest (Excalidraw's test runner)
- Mock external dependencies (WebSocket, encryption, storage)
- Test edge cases: empty arrays, null values, concurrent operations
- Run linting before commit (ESLint, Prettier)

## Verification Section
To verify this rule is followed:
1. **Test Coverage**: Run `yarn test:app -- --coverage` and check critical modules are >80%
2. **Test Patterns**: Verify tests follow arrange-act-assert pattern
3. **Edge Cases**: Check test files include tests for boundary conditions
4. **Mocks**: Search for mock implementations of WebSocket, LocalStorage, encryption
5. **TypeScript**: Run `yarn lint` and `yarn typecheck` - should have zero errors
6. **Before Commit**: Verify husky pre-commit hook runs tests

## Example
```typescript
// ✓ Good
describe('addElement', () => {
  it('should add element to empty state', () => {
    const state = { elements: [], timestamp: 0 };
    const result = addElement(state, newElement);
    expect(result.elements).toHaveLength(1);
    expect(result.timestamp).toBeGreaterThan(0);
  });
  
  it('should handle null element gracefully', () => {
    const state = { elements: [existing], timestamp: 0 };
    const result = addElement(state, null as any);
    expect(result.elements).toEqual([existing]);
  });
});

// ✗ Bad
test('it works', () => {
  const result = addElement(...);
  expect(result).toBeDefined();
});

async function fetchData() {
  const response = await fetch(url);
  return response.json();
} // No test coverage, no error handling
```
