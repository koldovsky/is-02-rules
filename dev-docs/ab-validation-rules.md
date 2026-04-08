# A/B validation rules

## Goal

Validate whether the repository guidance format is usable for GitHub Copilot workflows (A) versus Cursor-oriented layout assumptions (B).

## Test scenario

- Scope: docs-only setup for agent rules and commands.
- Inputs: command docs, rule docs, onboarding docs.
- Success criteria:
  - At least 6 rule files with `How to verify` section.
  - At least 2 custom command docs.
  - Onboarding docs clearly describe project context and conventions.

## Variant A (GitHub Copilot structure)

- Paths used: `.github/commands/`, `.github/rules/`, `onboarding-docs/`.
- Result:
  - 9 rule files present, each with `How to verify`.
  - 3 command docs present.
  - `AGENTS.md` and `CLOUDE.MD` present.
- Status: PASS.

## Variant B (Cursor-only path expectation)

- Paths expected: `.cursor/commands/`, `.cursor/rules/`.
- Result:
  - Not applied in this repository by design.
  - Would duplicate the source of truth and diverge from Copilot instructions.
- Status: FAIL (intended).

## Conclusion

Use Variant A as the canonical setup for this repository because the active tooling is GitHub Copilot, not Cursor.
