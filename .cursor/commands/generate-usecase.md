---
description: "Generate a new UseCase following project conventions"
---

Create a new UseCase named $ARGUMENTS in the domain/usecase/ directory:

1. Create the file $ARGUMENTS.kt
2. Extend UseCase<$ARGUMENTSParams, ReturnType> (adjust ReturnType to context)
3. Define a Params inner data class if parameters are needed, or use UseCase.None
4. Implement the run() suspend function returning Either<Failure, ReturnType>
5. NEVER throw exceptions — return Either.Left(Failure.XYZ) on error
6. Add a unit test file $ARGUMENTSTest.kt following AAA pattern with MockK
7. Check .cursor/rules/ for architecture and error-handling constraints

The UseCase must have zero Android imports — pure Kotlin only.