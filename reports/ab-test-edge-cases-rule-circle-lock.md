# A/B test report: edge-cases rule vs minimal — circle lock (selected-shape-actions)

## 1. Purpose

Compare **Path A** (work aligned with `.cursor/rules/edge-cases-and-test-generation.mdc`: surface edge cases, align scenarios, add tests) versus **Path B** (minimal feature slice: happy path + one integration surface) for the same product ask:

- **UI:** A checkbox in **desktop** `selected-shape-actions` for a **single selected ellipse**.
- **Behavior:** “Circle lock” — width and height stay equal; enabling lock **snaps** the ellipse to a square using **`min(width, height)`**; persistence via **`customData.circleLock`** on the element.

Implementations are on **throwaway branches** (not `master`). This document records **what was built**, **what was executed**, and **what still differs in process and risk**.

**Note on git shape:** This experiment built **Path A on top of Path B** (sequential commits). Future runs should follow **`.cursor/commands/ab-test-cursor-rule.md`**: Path A and Path B are **sibling branches from `master`**, with **no reuse** of commits between them—compare `git diff master..path-b` and `git diff master..path-a` instead of stacking.

---

## 2. Branches and scope (actual)

| Branch | Commit intent | What is in the branch |
|--------|----------------|------------------------|
| **`ab/circle-lock-path-b`** | Path **B** — minimal | New action `toggleCircleLock` in `packages/excalidraw/actions/actionCircleLock.tsx` (registered via `register()`, `PanelComponent` + `CheckboxItem`). Export in `packages/excalidraw/actions/index.ts`, `ActionName` in `packages/excalidraw/actions/types.ts`. Side-effect import in `packages/excalidraw/components/Actions.tsx` so registration runs before `registerAll`. Checkbox rendered in `SelectedShapeActions` when one ellipse is selected. `packages/excalidraw/components/App.tsx` `maybeHandleResize`: if single ellipse has `customData.circleLock`, resize uses **forced aspect ratio** (same as Shift). Label in `packages/excalidraw/locales/en.json` only. **No** automated tests. **No** Stats panel handling for typed dimensions. |
| **`ab/circle-lock-path-a`** | Path **A** — rule-style hardening | **Everything in B**, plus: **`packages/excalidraw/actions/actionCircleLock.test.tsx`** (Vitest), and **`packages/excalidraw/components/Stats/Dimension.tsx`**: `_shouldKeepAspectRatio` treats ellipse + `customData.circleLock` like image aspect lock so **Stats** width/height drags stay 1:1. This report file is tracked on **A** (not on **B**). |

**Product choices encoded in code (both paths):**

- Ellipse **only**; predicate hides the action unless exactly **one** selected element is an ellipse.
- On **enable**, dimensions become **`min(w,h)` × `min(w,h)`** (not max, not area-preserving).
- State in **`customData`** (avoids edits to protected `packages/excalidraw/types.ts` / `restore.ts` for this experiment).

**Out of scope on both branches (known gaps):**

- `CompactShapeActions` / `MobileShapeActions` — no circle-lock control.
- Broader i18n — **en.json** only for the new string.
- Explicit tests for resize gestures, undo/redo, or file reload (not added on Path A).

---

## 3. Methodology (rule vs branch mapping)

| Idea | Path B | Path A |
|------|--------|--------|
| Edge-cases rule | Not applied: ship the smallest vertical slice. | Applied in **this run** as: add **tests** for core toggles + one negative; fix **Stats** dimension path so “circle” is not broken when editing numbers. |
| Chat / product alignment | Implicit (defaults above). | Same defaults; no separate transcript — captured as **§2** and **§6**. |
| Automated tests | None. | `actionCircleLock.test.tsx` + runnable command below. |
| Full suite | Not required for this throwaway. | **Recommended** before any real merge: `yarn test:update` and `yarn test:typecheck` per **AGENTS.md**. |

---

## 4. What we ran (verification log)

| Step | Command | Result (when last run in this effort) |
|------|---------|----------------------------------------|
| Typecheck | `yarn test:typecheck` | Pass (`tsc`). |
| Path A unit tests | `yarn vitest run packages/excalidraw/actions/actionCircleLock.test.tsx` | 3 tests passed (enable snap, toggle off, non-ellipse no-op). |

**Inspect diffs:**

```bash
git diff master..ab/circle-lock-path-b
git diff master..ab/circle-lock-path-a
# This run also allows comparing A as follow-on to B:
git diff ab/circle-lock-path-b..ab/circle-lock-path-a
```

**Manual smoke (optional):** `yarn start` from repo root, select one ellipse, use the new checkbox, drag resize handles; on Path A only, open **Stats** and drag width/height with lock on.

---

## 5. Path A vs Path B — observed delta (what the rule added)

| Area | Path B | Path A |
|------|--------|--------|
| **Regression signal** | None in CI. | Three Vitest cases document intent (snap, unlock, rectangle guard). |
| **Stats / numeric dimensions** | Lock can disagree with typed W/H behavior. | `_shouldKeepAspectRatio` extended for ellipse + `circleLock`. |
| **Documentation** | Code only. | This report + branch table. |
| **Time / diff size** | Smaller first commit. | Second commit (+tests, +Dimension, +report). |

Sections below keep **generic** risk notes (multi-select, compact UI, persistence) where the throwaway did **not** fully prove or disprove them — useful for a **production** follow-up.

---

## 6. Edge cases and questions (checklist for a real PR)

Already **partially** addressed: single ellipse, resize with lock, Stats dimensions (Path A), `customData` round-trip via normal element handling.

Still **open** if shipping broadly:

1. **Selection:** Multi-ellipse or mixed selection — action `perform` returns `false` if not one ellipse; no dedicated test.
2. **Compact / mobile** — control absent; parity TBD.
3. **Snap rule** — product may want max side or area-preserving instead of `min`.
4. **Locales** — add `labels.circleLock` to non-English locale files or rely on fallback policy.
5. **Protected files** — a first-class typed field might still need approval for `packages/excalidraw/types.ts` / `restore.ts` per **do-not-touch**; `customData` was the experimental shortcut.

---

## 7. Side-by-side (process + this run)

| Dimension | Path A (with rule-style hardening) | Path B (minimal) |
|-----------|-----------------------------------|---------------------|
| Automated tests | Yes (`actionCircleLock.test.tsx`) | No |
| Secondary input surfaces (Stats) | Adjusted (`Dimension.tsx`) | Not adjusted |
| Ambiguity | Defaults documented here | Defaults only in code |
| Time to first demo | Two-step branch (B then A) | One commit |

---

## 8. Conclusion

For this experiment, **Path A** added **measurable** hardening: **tests** and **Stats** consistency that **Path B** omitted. Remaining UX gaps (compact/mobile, full locale, broader scenarios) are **shared** unless addressed explicitly.

---

## 9. Review — feature (circle lock)

Use this block to lock **product** decisions if you merge or rewrite the feature.

| # | Question | Your answer |
|---|----------|-------------|
| 1 | Should **snap on enable** stay **`min(w,h)`** for a production spec? | **Yes** |
| 2 | Is **`customData.circleLock`** acceptable long-term, or migrate to a typed field (with approved schema/restore changes)? | **Yes** — acceptable for now. *(This run did **not** use explicit in-chat product questions; a stricter reading of the edge-cases rule would still **ask in chat** when behavior is ambiguous.)* |
| 3 | Should Path-A-style **tests + secondary surfaces** (e.g. Stats) be **required** for similar geometry constraints? | **Yes** |

---

## 10. Review — A/B methodology (this experiment)

These questions are about **whether to keep using** the “Path A vs Path B + throwaway branches + report” approach, not about the ellipse checkbox itself.

| # | Question | Your answer |
|---|----------|-------------|
| 1 | Was **splitting work across two branches** (`ab/circle-lock-path-b` then `ab/circle-lock-path-a`) clearer than one branch with two commits or tags? | **Yes** |
| 2 | Did **`git diff` B→A** make the **value of the edge-cases rule** obvious enough (tests + extra surface) for you or reviewers? | **Yes** — *but alignment was **not** done via in-chat questions in this run; consider that for future A/B runs.* |
| 3 | **Cost vs benefit:** Was the extra time (second commit, tests, report) **worth it** for teaching, onboarding, or deciding future AI rules? | **Yes** |
| 4 | Would you **repeat this A/B pattern** for other `.cursor/rules` (e.g. `conventions.mdc`), or reserve it for rules that imply **tests** (like edge-cases)? | **Yes** — use for **other rules** too. Standard workflow: **`.cursor/commands/ab-test-cursor-rule.md`**. |
| 5 | Should a **written report** like this be **required** whenever someone runs an A/B rule experiment, or optional? | **Mandatory** |
| 6 | **After review:** delete the throwaway branches, **keep** them as reference, or **merge** Path A to a feature branch? | **Keep** branches until explicitly told to delete |

**Notes (optional):**

- **Standardized next steps** for future runs are documented in **`.cursor/commands/ab-test-cursor-rule.md`** (scenario → report template → two branches → disable rule → Path B on `path-b` → re-enable rule → Path A on `path-a` → verify → review §9–10).
- **Improvement for next time:** run **in-chat edge-case / product questions** on Path A when the rule calls for them, so the “ask when needed” part of the rule is reflected in the experiment, not only tests and code.

---

## 11. How to verify this report

1. `git branch --list 'ab/circle-lock-path-*'` — both branches exist locally.
2. Run **§4** commands; Path A tests should pass on `ab/circle-lock-path-a`.
3. Open `.cursor/rules/edge-cases-and-test-generation.mdc` and compare intent to **§3–5**.
4. **§9–10** filled (this revision). Commit the report if you want answers in history.
5. For future A/B rule tests, follow **`.cursor/commands/ab-test-cursor-rule.md`**.
