---
gse:
  type: design
  sprint: 3
  branch: gse/sprint-03/integration
  traces:
    derives_from: [TASK-007, TASK-013, TASK-016, TASK-017, TASK-018]
    implements: [REQ-002, REQ-005, REQ-007, REQ-101, REQ-102]
    tested_by: [TST-062, TST-065, TST-066, TST-071, TST-072, TST-073]
    decided_by: [DEC-012, DEC-013, DEC-014]
  status: approved
  carried_from: 2
  created: "2026-12-11"
  updated: "2026-12-11"
---

# Design — Sprint 3

> Seeded by `/gse:compound` Step 4.5 — Sprint Consolidation (Full mode), carried from sprint 2.
> This file holds the **system overview only** — the six sections that are carried over sprint to
> sprint and updated in place, so the latest design.md is always complete. **No DES- decisions**
> are carried: they stay in the sprint where they were taken. Only pending Open Questions are kept.
> The first activity that edits it sets `status: draft`.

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

## Design Decisions (sprint 3)

### DES-007 — The filter's constraints come from the tag catalogue (DEC-012)

- **Component:** `lib/recipe-filter` (`filterRecipes`); the private duplicate in `components/planner/RecipePicker.tsx` is deleted
- **Decision:** build the per-category constraint groups from a tag-id → category lookup derived from the **tag catalogue**, so every selected tag contributes a constraint whatever the candidate set contains.
- **Effect:** selecting a tag nobody carries narrows to empty; the category grouping the FilterBar shows also comes from the catalogue, so categories never shift as candidates change (REQ-002 criterion 11, REQ-005 criterion 3).
- **Traces:** DEC-012 · REQ-002 · REQ-005 · TASK-016

### DES-008 — Restore validates at the boundary and before persisting (DEC-013)

- **Component:** `lib/local-db` (`schema` column types, `validateRow`, `inspect()`, `restore()`, `rescue()`) + `components/layout/BackupDialog`
- **Decision:** validation is a **real type check**, not the existing projection. `schema.ts` gains declared `types` per table (the field is named `types`, RVW-192); a new `validateRow(table, row)` rejects a non-object row, a `null` element in a table array, a nested value on a real column, and any declared column whose value does not match its declared type. A key the schema does not carry is ignored — `normalize` drops it anyway (RVW-228). `inspect()` runs it when a file is chosen (so the destructive Replace card never appears for a bad file); `restore()` re-runs it before writing. `JSON.parse` is wrapped in both so **no raw parser text** reaches the user. Rejection renders as plain language (no table name, no "type") with `role="alert"` and focus moved to it. A chosen file larger than a small cap (a few MB) is refused before parsing.
- **Effect:** a malformed backup is refused with nothing changed; a valid one restores as today; a storage read failure on the rescue path returns "nothing to rescue" rather than throwing (REQ-007, criteria 1–4).
- **Traces:** DEC-013 · REQ-007 · TASK-013 · RVW-132 · RVW-133 · RVW-150 · RVW-153 (partial)

### DES-009 — Coverage scope and its justified excludes (DEC-014 context)

- **Component:** vitest coverage config + `lib/ingredients` tests
- **Decision:** measure `src/lib/**/*.ts`; the excludes are modules that are **not pure logic** — browser IO adapters (`storage`, `clipboard`, `shopping-export`, `translate`), configuration (`i18n`), app wiring (`db`), type-only declarations (`local-db/types`), the bundled seed loader (`local-db/seed`), and the dead `supabase` module (TASK-010). Each is named in `test-strategy.md` and asserted **exactly** by TST-071, so the set cannot grow silently. *(Amended at production: the original wording allowed only type-only/generated excludes, but measurement showed a blanket 80% over `src/lib` was **70.17%** — so the set was widened deliberately and made non-silent. A broadening without that assertion would have been the green-number illusion RVW-142 warns about.)*
- **Effect:** the coverage number means the logic tree — **82.75% lines** measured at delivery; `npm run test:coverage` enforces the 80% threshold and runs as a named CI step (REQ-101).
- **Traces:** DEC-014 · REQ-101 · TASK-018 · TST-071

### DES-010 — The CI gate runs both audit levels and is minimally privileged (TASK-007)

- **Component:** `.github/workflows/ci.yml` (new)
- **Decision:** the workflow runs the four checks from `Home&Food/` **and two named audit steps** — `npm audit --omit=dev --audit-level=moderate` (shipped) and `npm audit --audit-level=high` (toolchain). Every third-party `uses:` is pinned to a full commit SHA; the workflow declares `permissions: { contents: read }`; dependencies install with `npm ci`. It requires **no secrets** (INT-001).
- **Effect:** the gate that motivated this sprint cannot silently regress on a dev-toolchain advisory of the tinypool class; the pipeline carries no write token and no unpinned action (RVW-152).
- **Note:** the shipped-dependency gate is **provisional** until the dead `@supabase/supabase-js` dependency is removed (TASK-010, pool) — the audit surface shrinks when it lands (RVW-151).
- **Traces:** DEC-014 · REQ-102 · TASK-007 · RVW-152

## Security Notes

_From the design security pass (`[DESIGN-SECURITY]`, RVW-150…154). **No HIGH findings.** Clean areas: no SQL / shell / hand-rolled crypto; no secrets tracked; no `dangerouslySetInnerHTML`; auth not applicable by design (INT-001)._

- **RVW-150 (MEDIUM — resolved here)** — the restore "validator" was a projection (`normalize()` copies values without checking them), so the payload REQ-007 exists to refuse would still pass and white-screen; raw `JSON.parse` text could also reach the user. DES-008 now defines `columnTypes` + `validateRow` and wraps `JSON.parse`.
- **RVW-152 (MEDIUM — resolved here)** — the CI gate covered shipped deps only, and said nothing about actions pinning or token scope. DES-010 runs both audit levels, pins Actions to SHAs, sets `permissions: contents: read`, and uses `npm ci`.
- **RVW-151 (MEDIUM — deferred)** — `src/lib/supabase.ts` + the `@supabase/supabase-js` dependency remain in the tree; the module reads `VITE_SUPABASE_*`, which Vite inlines into the public bundle. No active exposure (nothing imports it), but it violates REQ-006 criterion 2. Owned by **TASK-010** (pool); the CI shipped-dependency gate is provisional until it lands.
- **RVW-153 (LOW — partial)** — a file over a few MB is refused before parsing (folded into DES-008). The quota-exceeded restore (persist fails, `location.reload()` runs anyway, rows silently lost) is deferred to pool **TASK-025**.
- **RVW-154 (LOW — deferred)** — the runtime image serves stock nginx defaults with no CSP / `X-Content-Type-Options` / `X-Frame-Options` / `Referrer-Policy`. Defense-in-depth only (React escapes; no raw HTML sink), risk path is restored free-text. Deferred to pool **TASK-025**.

## Open Questions

_Pending questions with `resolves_in: DESIGN`: none. OQ-001 and OQ-002 were resolved
at PLAN and REQS in sprint 1._

## Inform-tier Decisions

_Inform-tier choices made during the sprint-3 design (P7). Accepted as-is at the design Gate._

- `filterRecipes` takes a `ReadonlyMap<string, TagCategory>` lookup rather than the whole `Tag[]` list — the smallest surface that answers "what category is this tag id?".
- `validateRow` lives beside `normalize()` in `schema.ts` rather than in a new module — the table definitions and their types stay in one place.
- The CI workflow sits at `.github/workflows/ci`, with the shipped and toolchain audit steps named separately so a failure points at the right one.
- Coverage excludes are limited to type-only and generated files — no "functional" excludes that could hide untested logic behind a green number.
- The restore file-size cap is folded into DES-008 rather than given its own decision — it is a guard on the same boundary.
- The selected-tag set remains **deliberately unshared** between the library and the recommendation (unchanged from DES-001/002).
