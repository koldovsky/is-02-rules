# conventions

- Keep changes small and scoped to the requested behavior.
- Follow existing folder and naming patterns before introducing new abstractions.
- Prefer TypeScript with immutable values (`const`, `readonly`).
- Use optional chaining (`?.`) and nullish coalescing (`??`) where it reduces branching.

## How to verify

```zsh
yarn test:code
```

- Confirm no new lint violations.
- Confirm changed files follow existing naming conventions.
