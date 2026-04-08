# verify-ci

Run the local checks that should match CI expectations.

```zsh
yarn lint
yarn typecheck
yarn test
```

If you touch docs:

```zsh
cd dev-docs
yarn lint
yarn build
```

