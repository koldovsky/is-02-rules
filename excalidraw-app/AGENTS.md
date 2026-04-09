# Excalidraw App Shell

This folder is the hosted app wrapper around the reusable editor package. It owns app-specific integrations such as collaboration, sharing, app-language behavior, app-level state, and the app test files in `tests/`.

## Local Map

- `collab/`: socket/Firebase collaboration flow.
- `share/`: share/read-only link behavior.
- `data/`: app-specific persistence, Firebase helpers, and file handling.
- `app-language/`: app language UI behavior.
- `tests/`: app-focused Vitest coverage.

## Local Commands

- `yarn start`
- `npx vitest run excalidraw-app/tests/<file>.test.tsx`

## Rules

### 1. Keep Reusable Editor Logic In Packages

If a behavior should also apply to the published editor package, change it in `packages/` instead of re-implementing it in the host app. Keep this folder focused on app shell, hosting, and integration concerns.

#### How to verify

- Check that reusable editor behavior changes are implemented in `packages/excalidraw` or `packages/element`, not only in app wrappers.
- Review the diff to confirm app-only files are handling hosting concerns rather than duplicating editor logic.

### 2. Reuse Existing App Integration Paths

Use the current app patterns for `app-jotai`, env-driven settings, Firebase helpers, and Sentry/app error handling. Do not hardcode secrets, room identifiers, or new environment conventions.

#### How to verify

- Review changed code for existing imports from `app-jotai`, `app_constants`, and `data/` helpers.
- Confirm no credential, URL, or room secret was hardcoded into source.
- Run `yarn test:code` if app wiring or imports changed.

### 3. Pair App Behavior Changes With App-Level Verification

App shell changes should be validated in app tests even when the underlying editor package also has coverage. App-level regressions often show up in sharing, mobile menus, and collaboration glue.

#### How to verify

- Run the closest file in `excalidraw-app/tests`, such as `collab.test.tsx`, `MobileMenu.test.tsx`, or `LanguageList.test.tsx`.
- Inspect app snapshots intentionally when UI output changes.
