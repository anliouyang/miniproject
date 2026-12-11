---
gse:
  type: design
  sprint: 2
  branch: gse/sprint-02/integration
  traces:
    derives_from: [TASK-003, TASK-004, TASK-014]
    implements: [REQ-002, REQ-003, REQ-104]
    tested_by: []
    decided_by: [DEC-009]
  status: approved
  carried_from: 1
  created: "2026-12-10"
  updated: "2026-12-10"
---

# Design — Sprint 2

> System overview carried from sprint 1. DES- decisions are per-sprint: sprint 2's
> decisions are written here when DESIGN runs; nothing from sprint 1 is copied.

## Architecture Overview

KitchenMate is a single-page React 19 + TypeScript app with **no server**. Every
read and write goes through `src/lib/local-db` — a small Supabase-shaped client
over `localStorage`. React Query sits above it as the cache; screens never touch
storage directly.

Sprint 1 added two pure modules under `src/lib`. **Sprint 2 adds the rendered section,
the shopping-list action, the storage-error surface and the `item_key` migration**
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


## Component Diagram

```
Pages (RecipesPage, PlannerPage)          ← consumer only
        │
        ├── lib/recipe-filter.ts          filterRecipes(recipes, selected) → recipes
        │        └── types/recipe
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
- **Consumer:** `pages/RecipesPage`, `lib/recommendation`
- **Contract:**
  - `filterRecipes(recipes: Recipe[], selected: Set<string>): Recipe[]`
  - Input: any recipe list; a set of selected tag ids (may be empty)
  - Output: recipes matching the selection. Empty selection returns the input list.
  - Semantics: OR within a tag category, AND across categories; a recipe with no
    tags matches only an empty selection.
  - Errors: none — total function, no throws
  - Side effects: none (read-only, no mutation of `recipes`)

### Interface: `recommendDinner` (src/lib/recommendation.ts)

- **Provider:** `lib/recommendation`
- **Consumer:** `pages/PlannerPage` (sprint 2), the tests
- **Contract:**
  - `recommendDinner(input: RecommendInput): Recommendation[]`
  - `RecommendInput = { recipes: Recipe[]; selected: Set<string>; pantryKeys: Set<string>; lang: Lang; limit?: number }`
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
Library is needed only when sprint 2 renders the screen.


## Design Decisions — Sprint 2

### DES-004 — « Dinner tonight » is a Planner section composing `recommendDinner`

- **Decision:** the recommendation renders as a child section at the top of
  `PlannerPage`, calling the sprint-1 pure `recommendDinner` and reusing the shared
  `FilterBar`; its tag selection is its own (not shared with the library).
- **Rationale:** the pure composition already exists and is tested; the section only
  renders its output. Reusing `FilterBar` keeps one filter semantics (REQ-002
  criterion 2) instead of a second engine.
- **Traces:** implements REQ-002 (criteria 1–4); derives_from TASK-003.

### DES-005 — The add-missing action upserts on the canonical ingredient key

- **Decision:** `addMissingToShoppingList` maps each missing display name to
  `pantryKey(name_en)` and upserts into `shopping_list_items` on that key (DEC-009).
- **Rationale:** idempotence becomes a property of the write, not of a read-then-write
  check; the same code path serves the first and every later press.
- **Table alignment (RVW-085):** the `item_key` column + unique index are added and
  the auto-regeneration path is moved onto the same key, so one identity governs
  `shopping_list_items`; the migration backfills and de-duplicates existing rows.
- **Traces:** implements REQ-003; derives_from TASK-004; decided_by DEC-009.

### DES-006 — A store-write failure surfaces through an app-shell banner

- **Decision:** `LocalDb.persist()` signals failure to an app-shell state that renders
  a persistent visible message; the edit is not discarded and the app stays usable.
- **Rationale:** the whole product is `localStorage`; a silent failure loses the cook's
  pantry edits with no trace (RVW-020 → REQ-104). One surface, above every screen,
  avoids per-screen error handling.
- **Traces:** implements REQ-104; derives_from TASK-014.

## Security Notes — Sprint 2

_Design-layer security pass (Step 5.5), RVW-085…088. No HIGH. The app is client-only —
no server, no auth, no secrets, no network path — so the classic high-risk classes have
no surface (checked and clear: XSS, data egress, secret handling, input-validation
boundaries)._

- **RVW-085 (MEDIUM, resolved):** the shopping list carried two different identities
  (name-only vs name+unit) and stored no key. Resolved by the table alignment in
  DES-005 / Data Model: one `item_key`, a unique index, a backfill migration, and the
  auto path moved onto the same key.
- **RVW-086 (LOW, recorded):** the Dockerfile in `Home&Food/` must ship with a
  `.dockerignore` excluding `node_modules`, `dist`, `.git`, `docs`, `.env*`, `*.local`;
  the no-secret property is proven by a positive assertion over the image contents
  (RVW-021). This is TASK-008's acceptance — restated here so PRODUCE reads it.
- **RVW-087 (LOW, recorded):** TASK-010 (remove the retired `@supabase/supabase-js`
  and its dead modules) was deferred by DEC-008, overriding RVW-024's sequencing.
  Nothing compiled imports it and the image ships only `dist`, so the residue is
  install-time surface and audit noise (TASK-017). The deviation is deliberate.
- **RVW-088 (LOW, recorded):** `uploadRecipePhoto` has no type/size ceiling, so one
  large image can exhaust the quota. DES-006 makes the failure visible but does not
  prevent it; a type allowlist + byte ceiling is a candidate for a later cycle.

## Open Questions

_Pending questions with `resolves_in: DESIGN`: none. OQ-001 and OQ-002 were resolved
at PLAN and REQS respectively._

## Inform-tier Decisions

- Placed « Dinner tonight » as a child section of `PlannerPage` (no new route) — matches the card's "top of the Planner page".
- Named the new module `lib/shopping-list-action.ts` (action `addMissingToShoppingList`), following the `lib/recipe-filter` / `lib/recommendation` naming.
- Recorded the design security pass's LOW findings (RVW-086…088) in `## Security Notes` above, so PRODUCE and REVIEW read them.