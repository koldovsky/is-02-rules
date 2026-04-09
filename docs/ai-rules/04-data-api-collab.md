# Rule: Data, API, and Collaboration Flow

## Purpose
Protect existing share/collab architecture in `excalidraw-app` (backend share links, Firebase sync, Socket.IO transport, encryption/compression).

## Requirements
- MUST keep share import/export logic in `excalidraw-app/data/index.ts`.
- MUST keep Firebase scene/file logic in `excalidraw-app/data/firebase.ts`.
- MUST keep socket transport/session broadcasting in `excalidraw-app/collab/Portal.tsx`.
- MUST preserve encrypt/decrypt + compress/decompress flow for shared payloads.
- MUST use env-backed config (`VITE_APP_BACKEND_V2_*`, `VITE_APP_FIREBASE_CONFIG`); no new hardcoded service endpoints.
- MUST reuse existing sync helpers (for example `getSyncableElements`) instead of new parallel sync logic.

## Examples (if applicable)
- `excalidraw-app/data/index.ts`
- `excalidraw-app/data/firebase.ts`
- `excalidraw-app/collab/Portal.tsx`
- `excalidraw-app/app_constants.ts`

## How to verify (REQUIRED)
1. Inspect collab/data diffs.
```bash
git diff -- excalidraw-app/data excalidraw-app/collab excalidraw-app/app_constants.ts
```
2. Search for hardcoded URLs in these areas. Any new endpoint literal is a violation.
```bash
rg --line-number 'https?://|firebasestorage.googleapis.com' excalidraw-app/data excalidraw-app/collab
```
3. Confirm encrypt/compress references still exist in the flow.
```bash
rg --line-number 'encrypt|decrypt|compress|decompress' excalidraw-app/data excalidraw-app/collab
```
4. Run runtime validation.
```bash
yarn test:typecheck
yarn test:app --watch=false
yarn build
```
5. Violation = removed encryption/compression path, new hardcoded endpoint, or failed command.
