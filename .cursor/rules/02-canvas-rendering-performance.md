# Rule: Canvas & Rendering Performance

## Context
Excalidraw's core is canvas-based rendering. Performance is critical for smooth user interactions with large drawings. All canvas operations must be optimized.

## Requirement
- Use `requestAnimationFrame` for animations and redraws
- Batch DOM mutations and canvas operations
- Implement debouncing/throttling for frequent events (scroll, resize)
- Cache canvas rendering contexts and ImageData
- Avoid layout thrashing (read then write DOM)
- Profile with Chrome DevTools to ensure 60fps target

## Verification Section
To verify this rule is followed:
1. **Animation Check**: Search for direct `setTimeout` in render loops - should use `requestAnimationFrame` instead
2. **Event Handlers**: Verify scroll/resize handlers use `throttle` or `debounce` from lodash
3. **Context Caching**: Check that canvas contexts are stored in refs, not recreated each render
4. **No Layout Thrash**: Search for patterns like `element.offsetWidth` followed by `element.style.width`
5. **Performance Profile**: Use DevTools Performance tab to confirm 60fps during drawing
6. **Bundle Size**: Run `yarn build` and check that canvas code isn't duplicated

## Example
```typescript
// ✓ Good
const handleCanvasRender = useCallback(() => {
  requestAnimationFrame(() => {
    const ctx = canvasRef.current?.getContext('2d');
    ctx?.clearRect(0, 0, width, height);
    // batch all operations here
  });
}, [width, height]);

const debouncedResize = useMemo(
  () => debounce(handleResize, 100),
  []
);

// ✗ Bad
setInterval(() => canvas.redraw(), 16); // Use rAF instead
const offsetY = element.offsetHeight; // Layout thrash
element.style.top = offsetY + 100 + 'px';
```
