---
gse:
  type: design
  sprint: 1
  branch: gse/sprint-01/integration
  traces:
    derives_from: [PLN-001, TASK-001, TASK-002]
    implements: [REQ-002, REQ-004, REQ-101, REQ-102]
    tested_by: []
    decided_by: [DEC-004]
  status: approved
  created: "2026-12-10"
  updated: "2026-12-10"
---

# Design — Sprint 1

> Sprint-1 scope is narrow by design: two pure modules and the seam between them.
> The system overview is short because this app's architecture does not change in
> this sprint — the work is extracting logic that already exists and adding one
> new computation beside it.

## Architecture Overview

KitchenMate is a single-page React 19 + TypeScript app with **no server**. Every
read and write goes through `src/lib/local-db` — a small Supabase-shaped client
over `localStorage`. React Query sits above it as the cache; screens never touch
storage directly.

Sprint 1 adds two pure modules under `src/lib` and changes nothing else:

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

## Design Decisions

### DES-001 — Extract the tag filter verbatim into `src/lib/recipe-filter.ts`

- **Context:** `filterRecipes` is a private function inside `RecipesPage.tsx`
  (lines 19–35). The recommendation needs the same semantics, and the card forbids
  a second filter engine. REQ-002's semantics bullet pins the rules: OR within a
  category, AND across categories, « All » by default, untagged recipes only under
  « All ».
- **Options Considered:**
  1. Copy the function into a new module for the recommendation — duplicates the
     rule, guarantees drift. Rejected: the card explicitly forbids it.
  2. Extract it into `src/lib/recipe-filter.ts` and have both callers import it —
     one implementation, tests move with it.
  3. Move the filter into a React hook shared by both screens — couples pure logic
     to React, makes table-driven testing harder.
- **Decision:** Option 2. `filterRecipes` moves byte-for-byte in behaviour; the
  only change is its import path. No logic is rewritten during the move.
- **Rationale:** It preserves the existing, working semantics exactly (DEC-004
  relies on this), gives TASK-002 a tested foundation, and satisfies the card's
  "one named refactor with tests before and after".
- **Trade-offs:** `RecipesPage` gains an import and loses a private helper. If the
  refactor is wrong, the recipes screen breaks — which is precisely what the
  before/after tests are for.
- **Implements:** REQ-002, REQ-005
- **Status:** accepted

### DES-002 — One composed entry point: `recommendDinner`

- **Context:** The recommendation is a pipeline: filter → missing count → rank →
  cap at 10. TASK-002 owns the pipeline, TASK-003 (sprint 2) owns the screen. If the
  screen composes the steps itself, the composition is untested and tomorrow's UI
  can cap-or-sort in the wrong order.
- **Options Considered:**
  1. Expose `missingIngredients` and `rank` separately; let the screen compose.
     Cheap now, but the composition — the part most likely to be wrong — stays untested.
  2. Expose one `recommendDinner({ recipes, selected, pantryKeys, lang, limit })`
     that runs the whole pipeline, plus the two small functions it is built from.
  3. Put the pipeline inside the screen component with `useMemo`.
- **Decision:** Option 2. `recommendDinner` is pure and synchronous; it takes the
  recipe list, the selected tag ids, the pantry keys, the language and a limit
  (default 10). It returns ranked entries with their missing ingredient names.
- **Rationale:** The pipeline is the product. Composing it in a pure function means
  every REQ-002 criterion can be asserted without rendering anything — which is
  what makes sprint 1 deliverable proof without a UI.
- **Trade-offs:** Slightly more API surface than a bare rank function. Accepted:
  the two small functions stay exported for focused tests.
- **Implements:** REQ-002, REQ-101
- **Status:** accepted

### DES-003 — Tie-break on the displayed name, not the English name

- **Context:** OQ-002 fixed the tie-break as alphabetical. The app stores three
  names per recipe (`name_en`, `name_it`, `name_zh`) and displays the active
  language's. "Alphabetical" is ambiguous about which string.
- **Options Considered:**
  1. Sort on `name_en` always — deterministic and language-independent, but an
     Italian user sees an order that is not alphabetical to them.
  2. Sort on the displayed name for the active language — the order matches what
     the user reads, at the cost of the order changing with language.
  3. Sort on the recipe id — deterministic but meaningless to a user.
- **Decision:** Option 2. `recommendDinner` takes `lang` and sorts ties on the
  displayed name; the comparator falls back to `name_en` when a translation is
  missing, then to id, so the order is always total and stable.
- **Rationale:** A tie-break the user cannot perceive as ordered is not a tie-break.
  The fallback chain keeps it deterministic in every case.
- **Trade-offs:** Order differs per language; two test tables (en, it) instead of one.
- **Implements:** REQ-002 (criterion 6)
- **Status:** accepted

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

## Data Model

**Unchanged in sprint 1.** The sprint writes no schema change: `pantry_items`
already carries `idx_pantry_items_name_lower` (the case-insensitive identity of
REQ-001), and `recipe_tags` already exists for the tagging work of TASK-009.

**Deferred to sprint 2, and Gate-tier when it arrives:** `shopping_list_items` has
**no uniqueness index**, so "adding the same recipe again does not duplicate rows"
(REQ-003) cannot rely on a constraint the way the pantry does. That is a data-model
decision (`decisions.always_gate` includes `data-model`) and is deliberately not
taken here — TASK-004 is not in this sprint.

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

## Security Notes

_Design-layer security pass (Step 5.5), 10 December 2026. Rendered locally, no network,
no auth, one trust domain — so authentication, authorization, SQL injection, command
injection, CORS/CSRF, TLS and rate limiting are **not applicable by construction**, and
XSS was verified absent (no `innerHTML` / `dangerouslySetInnerHTML` / `eval` anywhere;
React escapes, and the audit confirmed it rather than assuming it). What follows is what
is real._

| ID | Severity | Finding | Handling |
|----|----------|---------|----------|
| RVW-020 | HIGH | **Silent persistence failure is unbounded data loss.** `LocalDb.persist()` catches every write error and only `console.warn`s; no screen ever shows an error. Reachable today: `uploadRecipePhoto` performs no type or size rejection, so one oversized or undecodable file can push the store past the quota, after which every subsequent pantry edit is lost on reload with nothing on screen. | **Promoted to REQ-104.** A bounded, user-visible failure state is a flag plus a banner, not research. Not deferred. |
| RVW-021 | MEDIUM | **"No secret in the image" had no mechanism.** `REQ-103` asserted the property but measured it with a build and a `curl`, neither of which inspects image contents. `.env.local` sits in the tree; a default `COPY . .` would carry it in. | Folded into **TASK-008**: `.dockerignore` becomes a named deliverable, and REQ-103's measurement becomes a positive assertion against the image, not a build result. |
| RVW-022 | MEDIUM | **The backup-restore path is an unvalidated trust boundary.** `restore()` checks shape but not types — `{"recipes":[{"title_en":{"a":1}}]}` persists an object where a string is expected, React throws, and because `restore` persists, the white screen survives reload. `rescue()` calls `localStorage.getItem` outside try/catch, unlike every other access. | **Pool TASK-013.** Distinct from the QA matrix's quota/corrupt-JSON gap, which named a different vector. |
| RVW-023 | LOW | `missing: string[]` crossed into sprint 2's write path with unspecified semantics — display text or keys? | **Pinned above** in the `missingIngredients` contract: display text out, keys re-derived on write. |
| RVW-024 | LOW | Supply-chain posture is unchanged but encoded as policy rather than a check: `@supabase/supabase-js` is a direct dependency that is dead code, and `i18next` ships the one moderate advisory. | **Sequencing note:** TASK-010 (remove Supabase) precedes TASK-008 (Docker) in sprint 2 so the first published image does not carry a dead auth SDK. CI gains `npm audit --omit=dev --audit-level=moderate` as a fifth check when REQ-102 reaches CI parity. |

## Open Questions

_Pending questions with `resolves_in: DESIGN`: none. OQ-001 and OQ-002 were resolved
at PLAN and REQS respectively._