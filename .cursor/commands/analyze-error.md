---
description: "Analyze and fix a build or runtime error following project constraints"
---

Analyze and fix the following error: $ARGUMENTS

1. Read the full error message and stack trace
2. Locate the source file and line causing the error
3. Identify root cause: type mismatch, missing Either wrapping, wrong layer import, etc.
4. Check .cursor/rules/ for constraints before suggesting a fix
5. Propose a fix that:
   - Does NOT use !! operator
   - Does NOT introduce try/catch in domain layer
   - Does NOT violate layer boundaries (no Android imports in domain/)
   - Does NOT modify protected files (Either.kt, UseCase.kt, None.kt)
6. Apply the fix and confirm the project builds successfully