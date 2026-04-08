# testing

- Every behavior change must include updated or new tests.
- Bug fixes require at least one regression test when feasible.
- Keep tests deterministic and independent.

## How to verify

```zsh
yarn test:app --watch=false
yarn test:typecheck
yarn test:code
```

- Confirm changed code paths are covered by at least one automated test.
