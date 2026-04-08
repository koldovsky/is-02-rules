# i18n-locales

- Do not hardcode user-facing strings if localization keys are expected.
- Keep translation keys stable; avoid unnecessary renames.
- When adding UI text, update related locale entries.

## How to verify

```zsh
yarn locales-coverage
```

- Check that newly added keys exist in required locale files.
