# AGENTS.md

## Project
Android Clean Architecture sample app (Kotlin) demonstrating Uncle Bob's
Clean Architecture with three strict layers: Presentation, Domain, Data.

Repository: https://github.com/android10/Android-CleanArchitecture-Kotlin

## Project Structure
- `core/functional/` — Either, None (error handling primitives)
- `core/interactor/` — Base UseCase with coroutine dispatch
- `core/extension/` — Kotlin extension functions
- `features/movies/domain/` — Entities, Repository interface, UseCases
- `features/movies/data/` — RepositoryImpl, NetworkDataSource, DTOs
- `features/movies/view/` — Fragment, ViewModel, Adapter

## Development Workflow
1. Install dependencies: `./gradlew build`
2. Run unit tests: `./gradlew test`
3. Run acceptance tests: `./gradlew runAcceptanceTests`
4. Static analysis: `./gradlew runStaticCodeAnalysis`
5. Test coverage: `./gradlew runTestCoverage`

## Code Style
- Kotlin strict: no `!!`, no `var` when `val` possible, no raw Thread()
- Named exports, data classes for entities and DTOs
- Extension functions only in core/extension/

## Architecture Constraints
- Domain layer: zero Android imports, pure Kotlin only
- Error handling: Either<Failure, T> everywhere — no exceptions, no try/catch in domain
- UseCases: only way for Presentation to talk to Domain
- DI: ServiceLocator in AndroidApplication.kt — no Hilt/Dagger/Koin

## Protected Files — NEVER modify without full review
- `core/functional/Either.kt`
- `core/interactor/UseCase.kt`
- `core/functional/None.kt`

## Testing
- JUnit 4 + MockK — no Mockito, no Thread.sleep()
- AAA pattern: given / when / then comments in every test
- Every UseCase must have a corresponding test class