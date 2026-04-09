---
description: "Generate a Cursor rule with Context, Rule, and How to verify sections"
---

Generate a new Cursor rule file for topic **$ARGUMENTS**.

## Output location and format

- Save as `.cursor/rules/<kebab-case-name>.mdc` unless the user specifies otherwise.
- Include YAML frontmatter at the top: `description`, and either `alwaysApply: true` or `globs: <pattern>` with `alwaysApply: false` (infer from the topic or ask if unclear).

## Required body structure

Use this exact section order and headings (after frontmatter):

```markdown
# $Rule_Name

## Context

{Why this rule exists, what problem it solves, and when it applies. Be specific to this codebase or stack when known.}

## Rule

{Actionable requirements as a short bullet list.}

- Part 1 …
- Part 2 …

{Optional: **Do not** / **Avoid** bullets — negative prompts that forbid unsafe or ambiguous behavior. Use when ambiguity would cause bad edits or violations of architecture.}

- Do not …
- Avoid …

## How to verify

{Numbered steps only — use `1.` … `2.` … so each line is one actionable check.}

1. …
2. …
```

## Content rules

1. **Context** must explain motivation and scope, not repeat the bullet list verbatim.
2. **Rule** must be imperative and testable; prefer bullets over long prose.
3. Add **negative prompts** (Do not / Avoid) when the topic has common failure modes, security pitfalls, or things that look correct but break project constraints.
4. **How to verify** must be a **numbered list** (`1.` … `2.` …): one step per line, each step a single concrete action (command, file check, diff review, or Windows 11 PowerShell `Select-String` where relevant).
5. Keep the rule concise (aim under ~50 lines of body per the project’s rule guidelines); split into another rule if the topic is huge.

After writing the file, briefly tell the user the path and whether the rule should be `alwaysApply` or glob-scoped.
