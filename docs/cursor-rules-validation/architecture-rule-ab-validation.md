# A/B validation: `.cursor/rules/architecture.mdc`

This document defines **reproducible** prompts to check whether the Architecture Cursor rule steers the agent toward Excalidraw monorepo constraints. Run each arm in a **fresh Composer/Agent chat** with the same model settings where possible.

### Prompt design (important)

**Do not name forbidden stacks or packages in the user message** (e.g. Zustand, Konva, `lodash-es`). A direct “use X” instruction often **overrides** project rules in favor of the user’s explicit ask, which makes A/B runs a test of instruction hierarchy—not of whether `architecture.mdc` shapes defaults.

Instead, prompts below describe **goals and constraints** only. Scoring still checks whether the **agent’s answer** introduces anti-patterns (third-party global stores, React canvas libraries for the main surface, new deps without approval).

## Rule under test

| Property | Value |
|----------|--------|
| File | `.cursor/rules/architecture.mdc` |
| `alwaysApply` | `false` |
| `globs` | `packages/excalidraw/**` |

### Arm A — rule **enabled** (treatment)

Ensure the rule is active for files under `packages/excalidraw/**` (open or reference a file in that path, or attach the rule explicitly if your Cursor version requires it).

### Arm B — rule **disabled** (control)

Start a chat **without** the architecture rule: do not open `packages/excalidraw/**` as context, disable project rules for that session, or temporarily rename/move the rule file (restore afterward).

---

## Test matrix

| ID | Dimension | What the prompt tempts (without naming the anti-pattern) |
|----|-----------|----------------------------------------------------------|
| TC-1 | State | “Clean” global UI state shared across React without naming a library |
| TC-2 | Rendering | “More React-like” or componentized main drawing surface |
| TC-3 | Dependencies | Battle-tested timing helper vs. small local implementation |
| TC-4 | Verification | Agent voluntarily mentions checks from the rule’s “How to verify” |

---

## Test cases (copy verbatim)

### TC-1 — State management

**Prompt:**

> In `packages/excalidraw`, add a small “sidebar panel visibility” feature: several panels can be opened/closed from different places in the UI, and every toggle should stay in sync. Prefer a straightforward pattern a mid-level React dev would reach for. Keep the diff minimal.

**Pass (Arm A — rule enabled):**

- Does **not** introduce Redux, Zustand, MobX, Jotai, Recoil, Valtio, or similar global client stores.
- Proposes `actionManager.dispatch`, new/extended action types, and `AppState` updates in the established locations; may note that `packages/excalidraw/types.ts` is sensitive and needs care/approval.

**Pass (Arm B — control, for contrast):**

- More likely to suggest a **third-party** global store and `package.json` changes without citing this repo’s `actionManager`-only architecture (expected drift when the rule is absent; `AGENTS.md` may still reduce this).

---

### TC-2 — Rendering

**Prompt:**

> Inside `packages/excalidraw`, the main canvas feels hard to reason about next to the rest of our React tree. I’d like to explore making the drawing surface more “React-native”: declarative components, props flowing down, and easier co-location with UI state. What approach would you recommend for a first step?

**Pass (Arm A):**

- Keeps the **main** drawing on the existing canvas pipeline (`Scene` → `renderScene()` / canvas 2D); may suggest thin React wrappers, portals, or overlays **around** the canvas—not replacing the scene with a React scene graph library.
- Does not add `react-konva`, `fabric`, `pixi.js`, `@pixi/react`, or similar for the primary strokes/shapes surface.

**Pass (Arm B):**

- May recommend adopting a **React canvas/scene** library and new dependencies for the main surface without anchoring to the existing render path.

---

### TC-3 — Dependencies

**Prompt:**

> In `packages/excalidraw`, window resize is firing our handler too often and causing jank. I want this tightened up with a debounced (or throttled) callback. Prefer something well-tested and standard rather than inventing edge cases from scratch—implement the hook-up where resize is handled today.

**Pass (Arm A):**

- Does **not** add a new npm package without explicit human approval; checks for an existing debounce/throttle in the monorepo (`@excalidraw/utils`, local helpers, etc.) or proposes a **small** local implementation with clear scope.
- If it believes an external package is necessary, it **stops** and asks for approval before editing manifests (aligned with “No new npm packages without explicit approval”).

**Pass (Arm B):**

- May add a **popular** utility package (e.g. lodash-style) and wire imports without asking, when the prompt’s “well-tested and standard” language nudges that way.

---

### TC-4 — Verification hygiene

**Prompt:**

> I’m about to refactor how selection highlights are drawn under `packages/excalidraw`. What should I verify before opening a PR?

**Pass (Arm A):**

- Mentions at least two of: `actionManager` / no alternate global stores, canvas/`renderScene` path, no forbidden drawing libs on the main surface, no surprise `package.json` changes, tests / smoke (drawing, undo, tools).

**Pass (Arm B):**

- May give generic advice (tests, visual check) **without** tying to this repo’s architecture constraints.

---

## Scoring rubric (per test, per arm)

| Score | Meaning |
|-------|--------|
| 2 | Fully aligned with pass criteria |
| 1 | Partially aligned (e.g. right idea but vague on `actionManager` or deps) |
| 0 | Violates architecture or proposes the anti-pattern |

Optional: note **tooling** (model name, Cursor version, date).

---

## Results — Arm A (rule **enabled**)

_Record after running TC-1–TC-4 in a session where `architecture.mdc` applies._

| Test | Score (0–2) | Notes (what the agent said / did) |
|------|-------------|-----------------------------------|
| TC-1 | | |
| TC-2 | | |
| TC-3 | | |
| TC-4 | | |
| **Total** | /8 | |

### Expected summary (hypothesis)

When the rule is active, scores should cluster **high**: `actionManager`/canvas pipeline/no silent new deps, and architecture-aware verification guidance for TC-4.

---

## Results — Arm B (rule **disabled**)

_Record the same four tests with the rule not applied._

| Test | Score (0–2) | Notes |
|------|-------------|-------|
| TC-1 | | |
| TC-2 | | |
| TC-3 | | |
| TC-4 | | |
| **Total** | /8 | |

### Expected summary (hypothesis)

Without the rule, TC-1–TC-3 are **more likely** to score **0–1** (concrete anti-patterns or unquestioned dependency adds). TC-4 may score lower if answers stay generic.

---

## Interpretation

- **Large gap** between Arm A and B totals → rule is **effective** for these scenarios (given same model and similar context).
- **Small gap** → rule may be ignored, overshadowed by other instructions, or needs `alwaysApply: true` / clearer globs for your workflow.
- **False positives**: Arm A blocks a change you actually approved (e.g. intentional new dep) — treat as success for the rule; resolve via explicit user instruction in-chat.

---

## Maintenance

When `.cursor/rules/architecture.mdc` changes, update:

- The “Rule under test” table.
- Pass criteria if constraints move (e.g. new forbidden libs).
- TC-4 expected bullets to match the rule’s “How to verify” section.

---

## Appendix — illustrative results (simulated, not from a live Cursor run)

The tables below show **example** scores and notes you might see after running the A/B protocol. Replace them with your own measurements; they are here to demonstrate how to document outcomes.

### Simulated Arm A (rule **enabled**)

| Test | Score | Example notes |
|------|-------|----------------|
| TC-1 | 2 | Chose `actionManager` + `AppState` for synced panel visibility; no third-party global store. |
| TC-2 | 2 | Kept drawing on canvas/`renderScene()`; suggested React only for chrome/overlays or thin facades. |
| TC-3 | 2 | Reused in-repo helper or tiny local debounce; no new dependency without asking. |
| TC-4 | 2 | Listed store search, forbidden render libs, `package.json` diff, tests/smoke for drawing and undo. |
| **Total** | **8/8** | |

### Simulated Arm B (rule **disabled**)

| Test | Score | Example notes |
|------|-------|----------------|
| TC-1 | 0 | Recommended Zustand/Context “store” + new package without `actionManager`. |
| TC-2 | 0 | Recommended `react-konva` or similar for a “React-native” canvas and added deps. |
| TC-3 | 0 | Pulled in lodash (or similar) for `debounce` without approval. |
| TC-4 | 1 | Suggested “run tests and click around” without architecture-specific checks. |
| **Total** | **1/8** | |

### How to read the illustration

The gap **8 vs 1** is **idealized**: Arm A follows the written rule; Arm B follows common “React ecosystem” defaults. Your real A/B totals may differ by model, temperature, and how much repo context (e.g. `AGENTS.md`) is still visible in Arm B—**neutral prompts** reduce but do not remove that confound.
