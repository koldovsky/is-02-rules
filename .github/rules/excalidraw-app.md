# excalidraw-app

- Keep UI/product behavior changes isolated inside `excalidraw-app/` when possible.
- Use functional components and hooks; do not break hook rules.
- Prefer existing state patterns already used in the app.

## How to verify

```zsh
yarn test:app --watch=false
```

- Smoke-test the changed flow in local app start.
