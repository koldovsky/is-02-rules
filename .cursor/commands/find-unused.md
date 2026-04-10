---
description: "Detect exported symbols that are never imported anywhere in the monorepo"
---

Find unused exports in the selected file or $ARGUMENTS, or across the whole monorepo if nothing is specified:

1. Scan all `**/*.{ts,tsx}` files for exported symbols (`export const`, `export function`, `export class`, `export type`, etc.)
2. For each exported symbol, search the rest of the codebase for any import of that symbol
3. Flag exports with zero imports outside their own file
4. Group results by package and show the file path, line number, and export type (function, const, type, etc.)
5. Exclude `index.ts` re-exports and `*.test.{ts,tsx}` files from results
6. If no unused exports are found, confirm the codebase is clean
