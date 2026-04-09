# Security

- Treat collaboration room keys, decrypted payloads, uploaded files, and persistence data as sensitive.
- Do not add debug logs that expose scene contents, room identifiers, or file payloads.
- Preserve encrypted collaboration and file-sync flows in `excalidraw-app/collab/`.
- Avoid introducing new external endpoints or dependencies without a strong reason.
- Keep links and external navigation aligned with existing lint and safety patterns.
