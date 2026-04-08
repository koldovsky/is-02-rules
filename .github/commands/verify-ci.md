# verify-ci

Custom command to run local checks closest to CI gates.

## Steps

```zsh
yarn test:typecheck
yarn test:code
yarn test:app --watch=false
```

If docs were changed:

```zsh
cd dev-docs
yarn install
yarn build
```
