# Rule: React Functional Components & Hooks

## Context
Excalidraw uses modern React patterns with functional components and hooks. All React components must follow established React best practices.

## Requirement
- Use only functional components with hooks (no class components)
- Follow React hooks rules (no conditional or nested hooks)
- Keep components focused and small (<300 lines)
- Use CSS modules for component styling
- Memoize expensive computations with `useMemo` and `useCallback`
- Use `useRef` for DOM references and stable object identities

## Verification Section
To verify this rule is followed:
1. **Code Review**: Check that no class-based components exist in modified files
2. **Hooks Usage**: Confirm hooks are always called at top level, never inside conditions/loops
3. **Size Check**: Run `wc -l` on `.tsx` files to ensure they're <300 lines
4. **Styling**: Verify `.module.scss` files are imported and used, never inline styles
5. **Performance**: Search for `useMemo`/`useCallback` usage in expensive operations
6. **Test**: Run `yarn test:app` to ensure hooks behave correctly in tests

## Example
```typescript
// ✓ Good
const MyComponent: React.FC<Props> = ({ data }) => {
  const [state, setState] = useState(0);
  const memoValue = useMemo(() => expensiveCalc(data), [data]);
  const handleClick = useCallback(() => setState(s => s + 1), []);
  
  return <div className={styles.container}>...</div>;
};

// ✗ Bad
class MyComponent extends React.Component {
  state = { value: 0 };
  render() {
    if (this.state.value > 0) {
      const hook = useState(0); // Invalid!
    }
  }
}
```
