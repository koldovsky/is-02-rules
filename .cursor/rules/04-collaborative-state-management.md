# Rule: Collaborative State Management

## Context
Excalidraw is a real-time collaborative tool. State must be managed in a way that supports synchronization, conflict resolution, and end-to-end encryption.

## Requirement
- Use centralized state management (avoid scattered local state)
- Implement conflict-free replicated data types (CRDT) properties
- Always include operation timestamps and unique identifiers
- Handle network failures with retry logic and optimistic updates
- Encrypt sensitive data before transmission (collaboration)
- Maintain operation history for undo/redo and synchronization

## Verification Section
To verify this rule is followed:
1. **State Centralization**: Check that element updates go through central store, not scattered setState calls
2. **Identifier Check**: Verify all collaborative entities have unique `id` and `timestamp` fields
3. **Encryption**: Search for data transmission - confirm sensitive fields are encrypted
4. **Undo/Redo**: Test undo/redo after collaborative changes work correctly
5. **Conflict Test**: Simulate concurrent edits using DevTools and verify correct merge behavior
6. **Network Simulation**: Use Chrome DevTools network throttling to test with latency/failures

## Example
```typescript
// ✓ Good
interface AppState {
  readonly elements: readonly ExcalidrawElement[];
  readonly history: readonly HistoryEntry[];
  readonly timestamp: number;
}

const addElement = (state: AppState, element: ExcalidrawElement) => ({
  ...state,
  elements: [...state.elements, element],
  timestamp: Date.now(),
});

// Send encrypted for collaboration
const encrypted = encryptForCollab(element);

// ✗ Bad
let globalElements: any[]; // Scattered global state
const [elements, setElements] = useState([]);
// Direct state update without history
elements.push(newElement);
```
