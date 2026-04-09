---
description: "Run an A/B comparison of a Cursor rule (Path B = rule off, Path A = rule on) with a report and two throwaway branches"
---

Use this workflow when comparing **assistant behavior with vs without** a specific `.cursor/rules/*.mdc` rule on the **same scenario** (e.g. a feature or refactor). Path **B** is minimal / rule effectively off; Path **A** follows the rule (edge cases, tests, alignment, etc.).

**Branch independence:** Build **Path B** and **Path A separately**. Do **not** merge, cherry-pick, or reuse commits from one branch in the other, and do not continue Path A “on top of” Path B. Both should implement the scenario from the **same starting base** (e.g. `master`) **without** sharing implementation output between runs—only the **scenario description** is shared.

## Prerequisites

- A **scenario** in plain language (what to build or change).
- A **target rule** file under `.cursor/rules/` (e.g. `edge-cases-and-test-generation.mdc`).

## Steps (assistant and human)

1. **Listen to the scenario** — confirm scope, non-goals, and which rule is under test.

2. **Create a report** — add `reports/ab-test-<short-topic>-<rule-kebab>.md` using the same structure as `reports/ab-test-edge-cases-rule-circle-lock.md` (purpose, branches table, methodology, verification log, Path A vs B delta, edge-case checklist, review tables §9–10, how to verify).

3. **Create two throwaway branches** from `master` (or your default base), e.g. `ab/<topic>-path-b` and `ab/<topic>-path-a`. Both start at the **same** commit—sibling branches, not a chain. Naming: `path-b` = without rule emphasis, `path-a` = with rule.

4. **Disable the rule for Path B** — in the rule’s `.mdc` frontmatter set `alwaysApply: false` and scope it so it only applies when manually invoked (per Cursor UI: **Apply manually**). Do **not** rely on that rule in chat for the Path B work (no `@` rule attachment if that would pull it in).

5. **Checkout branch B** — `git checkout ab/<topic>-path-b`.

6. **Path B — implement and commit** — run this command / follow the scenario with the rule **off**; produce the minimal slice; **commit** with a clear message (e.g. `ab(b): <topic> minimal`). **Do not** base this on any Path A work (Path A does not exist yet on disk as a separate implementation).

7. **Re-enable the rule for Path A** — undo the frontmatter (or settings) changes from step 4 so the rule applies again as intended for Path A work.

8. **Checkout branch A** — `git checkout ab/<topic>-path-a`. This branch should still match **master** (same base as B had before B’s commit). **Do not** merge `path-b` into `path-a`, cherry-pick from B, or copy B’s solution forward.

9. **Path A — implement and commit** — with the rule **on**, implement the **same scenario again from scratch** on this branch (tests, extra surfaces, documentation per the rule as appropriate); **commit** (e.g. `ab(a): <topic> with <rule-name>`). **Do not** reuse B’s commits or patch stack.

10. **Verification** — run the commands documented in the report (e.g. `yarn test:typecheck`, targeted Vitest); paste or summarize results into the report’s verification section.

11. **Ask for review** — prompt the human to fill **§9** (feature/product) and **§10** (A/B methodology) in the report. **Report is mandatory** for this process; **keep both branches** until the reviewer says to delete them.

## Notes

- **Order of work:** You may complete Path B first, then Path A, or the reverse—what matters is that each branch’s implementation is **independent**. Comparing `git diff master..path-b` vs `git diff master..path-a` should show **two separate approaches** to one scenario, not A as a delta on top of B.
- If **protected files** or architecture constraints apply, still follow `do-not-touch.mdc` and related rules—do not bypass them just because this is an experiment.
- **In-chat questions** for ambiguous edge cases (per edge-cases rule) should be used on Path A when the rule expects it; note in the report if that step was skipped.
- Template path reference: `reports/ab-test-edge-cases-rule-circle-lock.md` (not `@reports/…`).

## How to verify (after the run)

1. `git merge-base ab/<topic>-path-b ab/<topic>-path-a` equals the commit you branched from (e.g. `master`)—neither path branch should contain the other’s unique commits.
2. `git diff master..ab/<topic>-path-b` and `git diff master..ab/<topic>-path-a` each describe **one** independent implementation; the report’s “Path A vs B” delta is conceptual (rule on vs off), not a git range `path-b..path-a`.
3. The report file exists, includes filled **§9–10** after review, and records commands run and outcomes.
