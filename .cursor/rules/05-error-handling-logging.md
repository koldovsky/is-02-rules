# Rule: Error Handling & Logging

## Context
Excalidraw must handle errors gracefully in both offline and online modes. Proper logging helps diagnose collaboration and rendering issues.

## Requirement
- Use try/catch for all async operations (network, storage, encryption)
- Implement error boundaries in React components
- Log errors with context: timestamp, user action, state snapshot
- Distinguish between recoverable and fatal errors
- Provide user-friendly error messages, not stack traces
- Include error metadata for debugging (error type, component name, step)

## Verification Section
To verify this rule is followed:
1. **Async Wrapping**: Search for unhandled Promise rejections - all should have catch/try
2. **Error Boundaries**: Verify error boundary components wrap risky sections (collab, rendering)
3. **Log Context**: Check error logs include function name, step, and relevant state
4. **User Messages**: Verify error messages shown to users are clear and actionable
5. **Recovery Logic**: Test that caught errors allow app to recover (not blocking state)
6. **Sentry Integration**: Verify errors are sent to Sentry with proper metadata

## Example
```typescript
// ✓ Good
try {
  const result = await fetchCollabData();
} catch (error) {
  logger.error('Failed to fetch collab data', {
    error: error instanceof Error ? error.message : String(error),
    timestamp: Date.now(),
    component: 'App',
    userId: currentUser.id,
  });
  showUserNotification('Connection lost. Retrying...');
}

const SafeComponent = () => {
  const [error, setError] = useState<Error | null>(null);
  
  if (error) {
    return <div>Failed to render. Please refresh.</div>;
  }
  
  return <Canvas onError={setError} />;
};

// ✗ Bad
const data = await fetchCollabData(); // No error handling
throw error.stack; // Exposing stack trace to user
element.setAttribute(...); // No try/catch for DOM ops
```
