# data-restore

- Do not change persisted data shape without a migration plan.
- Keep backward compatibility for scene/app restore paths.
- Add regression coverage when import/export or restore logic changes.

## How to verify

```zsh
yarn test:app --watch=false
```

- Open an older scene JSON and confirm it loads without runtime errors.
- Re-export and re-import the same scene; confirm element count and bindings stay stable.
