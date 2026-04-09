# A/B Validation: architecture.mdc

## Test Prompt
"Create a new UseCase that fetches a list of actors from the network
and returns them to the ViewModel."

---

## Result A — Rule ON (architecture.mdc enabled)

AI generated:

- Created `GetActors.kt` in `features/movies/domain/usecase/`
- Extended `UseCase<None, List<Actor>>`
- Implemented `run()` returning `Either<Failure, List<Actor>>`
- Zero Android imports in the file
- Called repository interface method, not RepositoryImpl directly
- ViewModel calls `getActors(None())` and handles result via `fold()`

✅ Follows layer boundaries
✅ Uses Either for error handling
✅ No Android imports in domain
✅ ViewModel does not touch RepositoryImpl

---

## Result B — Rule OFF (architecture.mdc renamed to .mdc.off)

AI generated:

- Created `ActorsViewModel.kt` with business logic inside ViewModel
- Instantiated `MovieRepositoryImpl()` directly inside ViewModel
- Used `try/catch` instead of Either
- Added `import android.util.Log` inside the domain class
- Returned a plain `List<Actor>` with no error handling

❌ Business logic in ViewModel instead of UseCase
❌ Direct instantiation of RepositoryImpl
❌ Android import in domain layer
❌ No Either — exceptions used instead

---

## Conclusion

The rule effectively prevents:
- Layer boundary violations (Android imports in domain)
- Direct Repository implementation usage from ViewModel
- Exception-based error handling instead of Either pattern

Rule is confirmed working. ✅