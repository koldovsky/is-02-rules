# Collaboration Flow

This folder contains the hosted app's real-time collaboration glue. `Collab.tsx` coordinates socket lifecycle, Firebase-backed file sync, idle/presence updates, and reconciliation. `Portal.tsx` handles encrypted room traffic and throttled broadcasts.

## Rules

### 1. Keep Room And File Traffic Encrypted

Preserve the existing encrypted flow for room updates and file uploads. Do not add plaintext socket emits, plaintext storage of room keys, or debug logging that exposes decrypted payloads.

#### How to verify

- Inspect touched code for continued use of encryption helpers and `roomKey`-based flows.
- Confirm no new logs print room IDs, room keys, decrypted scene data, or raw file contents.
- Run `npx vitest run excalidraw-app/tests/collab.test.tsx`.

### 2. Keep Sync Incremental And Scene-Scoped

Broadcast only syncable scene data, and reuse existing throttling, `CaptureUpdateAction`, and version tracking behavior instead of sending broader updates than necessary.

#### How to verify

- Review `broadcastScene`, upload queueing, and reconciliation changes for reuse of existing sync filters.
- Confirm the change does not introduce unconditional full-scene broadcasts or app-state broadcasts.
- Run `npx vitest run excalidraw-app/tests/collab.test.tsx`.

### 3. Surface Failures Through Existing Error Paths

Offline, upload, and room-init failures should flow through the existing collab error state and UI rather than new ad hoc alerts or swallowed exceptions.

#### How to verify

- Check that error handling still updates existing error state instead of only logging.
- Confirm changed code still uses the established UI/reporting path for collab failures.
- If the change touches error branches, run the closest focused collab test and inspect the affected state updates.
