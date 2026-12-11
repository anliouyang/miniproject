---
gse:
  type: design
  sprint: 4
  branch: gse/sprint-04/integration
  traces:
    derives_from: []
    implements: []
    decided_by: []
  status: seeded
  carried_from: 3
  created: "2026-12-11"
  updated: "2026-12-11"
---

## Architecture Overview

KitchenMate is a single-page React 19 + TypeScript app with **no server**. Every
read and write goes through `src/lib/local-db` — a small Supabase-shaped client
over `localStorage`. React Query sits above it as the cache; screens never touch
storage directly.

Sprint 1 added two pure modules under `src/lib`; sprint 2 added the rendered section,
the shopping-list action, the storage-error surface and the `item_key` migration
(DES-004/005/006, DEC-009):

```
  pages/RecipesPage ──────────────→ lib/recipe-filter ─→ types (type-only)
                                          ▲
                                          │
  pages/PlannerPage (sprint 2) ──→ lib/recommendation ──┬→ lib/recipe-filter
                                          │             ├→ lib/ingredients
                                          │             └→ lib/pick-lang
                                          ▼
                                   lib/ingredients ─→ @/hooks (TYPE-ONLY)

  Arrows point from consumer to dependency. Nothing under lib/ imports a page
  or a component; the only upward edges are `import type` declarations, which
  are erased at build time (RVW-063).
```

Direction of dependency is one-way and downward: pages depend on `lib`, `lib`
never imports a page or a component. `recommendation` depends on `recipe-filter`
and `ingredients`; neither depends on `recommendation`.

**Sprint-2 modules (DES-004/005/006, DEC-009) — same one-way rule:**

```
  pages/PlannerPage ─→ components/planner/DinnerTonight (DES-004) ─→ lib/recommendation
                    └─→ lib/shopping-list-action (DES-005, DEC-009)
                             ├→ lib/recommendation
                             └→ lib/shopping-list
  components/layout/StorageErrorBanner (DES-006) ─→ hooks/useStorageError ─→ lib/local-db/storage-error
  lib/local-db/migrations (DEC-009) ─→ lib/local-db/client  (boot: item_key backfill + dismissal re-key)
```

`lib/*` imports only `lib/*` and types; `components/*` and `hooks/*` sit above them.

**Sprint-3 changes (DEC-012/013/014) — no new modules, three edits inside existing ones:**

```
  lib/recipe-filter ── now consumes the tag catalogue (TAG → category), not the candidates
        ▲                (DEC-012); RecipePicker's private duplicate filter is deleted
        └── consumers: pages/RecipesPage, lib/recommendation, components/planner/RecipePicker

  lib/local-db/client.restore() + inspect() ── validate row types before any write (DEC-013)
  components/layout/BackupDialog ── shows the rejection (plain language, role="alert")

  vitest 5 + i18next 27 ── toolchain majors taken to clear all advisories (DEC-014);
  .github/workflows/ci ── runs the four checks from Home&Food/ + the audit gate (TASK-007)
```

The one-way dependency rule is unchanged: `lib/*` still imports only `lib/*` and types; nothing under `lib/` imports a page or component.

## Component Diagram

```
Pages (RecipesPage, PlannerPage)          ← consumer only
        │
        ├── lib/recipe-filter.ts          filterRecipes(recipes, selected, index) → recipes
        │        └── types/recipe          (index: tag id → category, from the catalogue — DEC-012)
        │
        └── lib/recommendation.ts
                 ├── lib/recipe-filter      (DES-001)
                 ├── lib/ingredients        (pantryKey / canonicalName)
                 └── types/recipe
```

No cycles. `lib/recipe-filter` imports only types. `lib/recommendation` imports
`recipe-filter` and `ingredients`, never a page or a component.

## Interface Contracts

### Interface: `filterRecipes` (src/lib/recipe-filter.ts)

- **Provider:** `lib/recipe-filter`
- **Consumer:** `pages/RecipesPage`, `lib/recommendation`, `components/planner/RecipePicker` (its private duplicate is deleted — DEC-012)
- **Contract:**
  - `filterRecipes(recipes: Recipe[], selected: Set<string>, tagCategory: ReadonlyMap<string, TagCategory>): Recipe[]`
  - Input: any recipe list; a set of selected tag ids (may be empty); a tag-id → category lookup **from the tag catalogue** (the same catalogue the FilterBar reads)
  - Output: recipes matching the selection. Empty selection returns the input list.
  - Semantics: OR within a tag category, AND across categories; **every selected tag contributes a constraint** — a tag that no candidate carries narrows the result to empty rather than being silently ignored (DEC-012). A recipe with no tags matches only an empty selection.
  - **Off-catalogue invariant:** a selected id the index does not know falls back to the candidates, and if **no** candidate carries it the result is empty — so a missing or stale catalogue can never widen the list (RVW-221).
  - Errors: none — total function, no throws
  - Side effects: none (read-only, no mutation of `recipes`)

### Interface: `recommendDinner` (src/lib/recommendation.ts)

- **Provider:** `lib/recommendation`
- **Consumer:** `pages/PlannerPage` (sprint 2), the tests
- **Contract:**
  - `recommendDinner(input: RecommendInput): Recommendation[]`
  - `RecommendInput = { recipes: Recipe[]; tags: readonly Tag[]; selected: Set<string>; pantryKeys: Set<string>; lang: Lang; limit?: number }`
  - `Recommendation = { recipe: Recipe; missing: string[]; missingCount: number }`
  - Output: filtered, ranked, capped. `limit` defaults to 10 and applies **only
    when more than `limit` entries match** (REQ-002 criterion 4). A `limit` ≤ 0
    falls back to the default rather than returning a silently truncated list (RVW-047).
  - **Second exclusion, beyond the tag filter:** recipes with **no ingredient lines**
    are dropped. A recipe with nothing to cook is not a 0-missing winner, and ranking
    it first would recommend the uncookable (RVW-044). This is an exclusion, so it is
    named here rather than left implicit (RVW-061).
  - Ordering: `missingCount` ascending → displayed name ascending → `name_en` → id.
  - Errors: none — total function, no throws; malformed ingredient lines are skipped
  - Side effects: none. **Never reads the shopping list** (REQ-002 criterion 7).

### Interface: `missingIngredients` (src/lib/recommendation.ts, exported for tests)

- **Provider:** `lib/recommendation`
- **Consumer:** `recommendDinner`, focused unit tests
- **Contract:**
  - `missingIngredients(recipe: Recipe, pantryKeys: Set<string>, lang?: Lang): string[]`
  - Output: the display names **in `lang`** of ingredients whose `pantryKey` is absent
    from `pantryKeys`. Omitting `lang` yields English — `recommendDinner` always passes
    it, so the default exists only for focused unit tests (RVW-041, RVW-060).
  - Matching: `pantryKey` on both sides, so plurals and synonyms fold (REQ-002 criterion 5)
  - **`missing` carries DISPLAY text, never keys — and that text is language-dependent.**
    It exists to be rendered. Any write path (sprint 2, REQ-003) must persist
    `pantryKey(name_en)`, never these strings: persisting them would make a shopping
    row's visible text depend on the language the user happened to be viewing, and the
    list's dedupe would compare display text, re-opening the plural/synonym drift
    `pantryKey` closes (RVW-060).
  - Errors: none; an empty or missing ingredient name contributes nothing

### Interface: `DinnerTonight` (a Planner section) — DES-004

- **Provider:** `pages/PlannerPage` (new child section)
- **Consumer:** the household cook
- **Contract:**
  - Renders `recommendDinner({ recipes, selected, pantryKeys, lang, limit: 10 })`.
  - `selected` is the section's **own** tag selection, fed by the shared `FilterBar`
    (the selection is deliberately not shared with the library — see Shared State).
  - Each row shows the recipe's displayed name and its `missing` names; a recipe with
    zero missing shows « can cook now » (REQ-002 criterion 3).
  - An empty result renders an **explicit empty state**, never a blank area
    (REQ-002 criterion 2). Capping at 10 happens only when more than 10 match
    (criterion 4), delegated to `recommendDinner`'s `limit`.
  - Reads the pantry from the shared store at render time — never a cached copy
    (REQ-002 criteria 7, 8).
  - Errors: none raised to the tree; a store-read failure routes to the app-shell
    error surface (DES-006).

### Interface: `addMissingToShoppingList` (src/lib/shopping-list-action.ts) — DES-005

- **Provider:** `lib/shopping-list-action`
- **Consumer:** the « Dinner tonight » row action; the tests
- **Contract:**
  - `addMissingToShoppingList(input: { recipe: Recipe; pantryKeys: Set<string>; lang: Lang }): Promise<AddResult>`
  - Computes `missingIngredients(recipe, pantryKeys, lang)`, maps each display name to
    its **canonical key** `pantryKey(name_en)`, and **upserts** one row per key into
    `shopping_list_items` (DEC-009). The displayed text is derived from `name_en` +
    `lang`; only the canonical key is persisted as identity.
  - Idempotent by construction: a second call for the same recipe resolves every key to
    the existing row, so no duplicate is created and an existing `checked` state is
    **not** reset (REQ-003 criteria 1–2).
  - Errors: a failed store write surfaces via DES-006, not a silent `console.warn`
    (REQ-104).
  - Side effects: writes `shopping_list_items`; never touches `pantry_items` or the
    ranking (REQ-002 criterion 9).

### Interface: the app-shell storage-error surface — DES-006

- **Provider:** `lib/local-db` (failure signal) + an app-shell banner
- **Consumer:** every screen, via the app shell
- **Contract:**
  - `LocalDb.persist()` reports a write failure to a small app-shell state
    (`useStorageError`) instead of only `console.warn`.
  - The banner shows a **persistent, visible** message in the same interaction; the
    user's edit is not discarded, and the app stays usable (REQ-104).
  - Read failures on the rescue path (`localStorage.getItem`) are caught, not thrown.

### Interface: the backup surface — `inspect()` / `restore()` / `rescue()` (DES-008)

- **Provider:** `lib/local-db/client` (static `inspect`, instance `restore` / `rescue`)
- **Consumer:** `components/layout/BackupDialog`
- **Contract:**
  - `inspect(text: string): Record<string, number>` — parses and **type-validates** a backup document without touching the store; throws a plain-language message if it is not a KitchenMate backup or a row carries the wrong type.
  - `restore(text: string): Record<string, number>` — re-validates, then replaces every table and persists. Validation runs **before** any mutation: on rejection the store is untouched. Unknown tables are ignored; missing ones come back empty, so a snapshot taken before a table existed still restores.
  - `rescue(): unknown` — returns the rescue snapshot if present, and reports "nothing to rescue" on a storage read failure rather than throwing.
  - Errors: `inspect` / `restore` throw user-facing messages (rendered by `BackupDialog`, never console-only — RVW-104 class); `rescue` never throws.
  - Side effects: `restore` writes every table, and only after validation passes.

## Data Model

**Unchanged in sprint 1.** The sprint writes no schema change: `pantry_items`
already carries `idx_pantry_items_name_lower` (the case-insensitive identity of
REQ-001), and `recipe_tags` already exists for the tagging work of TASK-009.

**Sprint 2 — decided (DEC-009):** `shopping_list_items` gains a **unique key on the
ingredient's canonical identity** — `key = pantryKey(name_en)`, mirroring
`idx_pantry_items_name_lower` on `pantry_items`. One line per ingredient, globally:
adding Sichuan pepper from any recipe resolves to the same row under an upsert, so
"adding the same recipe again does not duplicate rows" (REQ-003) rests on a
constraint, not on application discipline. `checked` survives a reload (REQ-003
criterion 3). The visible text is rendered from `name_en` + the active language,
never stored as language-specific text (per the `missingIngredients` contract note).

**Security-pass refinement (RVW-085):** the identity is *stored*, not implied. A
`shopping_list_items.item_key` column (`= pantryKey(name_en)`) is added with a
**unique index** (`schema.ts`), plus a migration that backfills existing rows from
`name_en` and de-duplicates any name collisions (keeping the earliest, preserving a
`checked` state if any row carried one). The existing auto-regeneration
(`regenerateShoppingList`) is moved off `ingredientKey(name_en, unit)` onto the same
`item_key`, so **one identity governs the table**. Until the migration runs, "one line
per ingredient" is not guaranteed — the migration is part of TASK-004's acceptance.
*(RVW-090 corrected this claim: the manual write paths — `addManual` and `rename` —
must also carry `item_key`; fixed in sprint 2's FIX pass.)*

## Shared State

| Name | Scope (components) | Mechanism | Rationale | Traces |
|------|-------------------|-----------|-----------|--------|
| `pantry` | PantryPage, PlannerPage, recommendation | `local-db` store + React Query cache | One pantry, one truth. The recommendation reads the current pantry keys at call time — a copy would be the "outdated pantry" failure the user named | REQ-002 (criteria 7, 8) |
| `shoppingList` | ShoppingListPage, recipe detail | `local-db` store + React Query cache | Existing behaviour, protected by REQ-005. Never read by the recommendation | REQ-002 (criterion 7), REQ-005 |
| `language` | every screen | `i18next` singleton | Display names and the tie-break both depend on it | REQ-002 (criterion 6) |

**Deliberately not shared:** the selected tag set. The recipes screen and the
recommendation keep independent selections. Sharing them would make filtering the
library silently hide dinner suggestions — a coupling no requirement asks for.

## Technology Choices

No new runtime dependency. Sprint 1 adds **dev-only** tooling already approved by
PLN-001 (TASK-005): `vitest`, `@testing-library/react`, `@vitest/coverage-v8`,
`eslint`. The `external-dependency` Gate is satisfied by the plan's approval; if any
of these pulls a runtime dependency, that is re-gated at PRODUCE.

Tests run against pure functions — no DOM needed for REQ-002/REQ-101. Testing
Library is needed only when sprint 2 renders the screen (now the case).

**Sprint 3 — toolchain (DEC-014):** the two blocking advisories are cleared by
scoped majors — `vitest` 3 → **5** (tinypool ≤2.1.1, critical) and `i18next`
23 → **27** (the only *shipped* advisory, moderate); `vite`, `source-map-js` and
`postcss` clear with a non-breaking `npm audit fix`. i18next 27 is re-checked
across the app's three locales (en / it / zh), and vitest 5 is re-run against the
existing 75-test suite before delivery. No new runtime dependency is introduced —
the i18next major is a version bump of an existing one, not an addition.

## Open Questions

_Pending questions with `resolves_in: DESIGN`: none._
