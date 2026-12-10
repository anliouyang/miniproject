---
gse:
  type: test
  sprint: 1
  branch: gse/sprint-01/integration
  traces:
    derives_from: [TASK-001, TASK-002, TASK-005, TASK-009]
    implements: [REQ-002, REQ-004, REQ-101, REQ-102]
    decided_by: [DES-001, DES-002, DES-003, DEC-004]
  status: draft
  created: "2026-12-10"
  updated: "2026-12-10"
---

# Test Definitions — Sprint 1

## Test Strategy

- **Domain:** web
- **Pyramid target:** Unit 60% / Integration 25% / E2E 10% / Policy 5%
- **Coverage target:** 80% line coverage on the new pure modules (`lib/recipe-filter`, `lib/recommendation`) — REQ-101
- **Framework:** vitest (+ `@vitest/coverage-v8`); `@testing-library/react` installed but unused this sprint
- **Rationale:** three reasons from this project — (1) the sprint's whole product is two pure functions, so unit tests carry almost all the weight and cost nothing to run; (2) the top risk is that a **silent behaviour change** slips into the extracted filter and breaks the recipes screen, so the extraction is pinned by tests written *before* the move; (3) the card's four Must requirements are all expressed as concrete numbers, so table-driven cases can encode them literally instead of approximating them. Integration and E2E stay near their floor because sprint 1 renders nothing — those levels earn their share in sprint 2 (TASK-003/TASK-004).
- **Alternative considered:** a single end-to-end test that drives the app, ranks a real pantry and reads the rendered list — closer to the user, and it would cover filter + ranking + UI in one stroke. Excluded because it cannot run before sprint 2's screen exists, it is slow and flaky against `localStorage`, and when it fails it says "something is wrong" rather than which rule broke. Consequence: **now**, sprint 1 has no end-to-end evidence and the demo's story comes from unit-level proof; **3 months**, the fast suite makes refactoring cheap and the E2E layer covers the screen; **1 year**, the split stays honest — logic defects are caught in milliseconds, and E2E is reserved for wiring.
- **Revisit when:** sprint 2 adds the screen (integration/E2E shares rise), a security-sensitive module appears, or a HIGH quality gap is found in REVIEW.
- **CI:** none this sprint — TASK-007 lands in sprint 2. The four commands run **locally** on the delivered commit (REQ-102, `Verified in: sprint 1 locally`). From sprint 2 the same four run in CI, plus `npm audit --omit=dev --audit-level=moderate` (RVW-024).

## Test Data

- **Recipes, tags, pantry:** read from `Home&Food/backup/data/*.json` (53 recipes, 14 tags, 216 tag links) — the same data the app seeds from, so a test cannot pass on data the app does not have.
- **The card's pantry fixture:** silken tofu, spring onions, doubanjiang, white rice, onion — built per test via the `pantry()` factory, never a shared mutable `Set` (RVW-071).
- **Synthetic fixtures** where the real data is inconvenient (e.g. a deliberately untagged recipe for TST-007) are built inline and clearly named as synthetic.
- **No network, no clock, no random values** in any test — every case is deterministic.
- **The data tests read the real seed files** (`recipe-tags.test.ts`) rather than fixtures, so a claim about the library cannot pass on data the app does not ship. Added after RVW-030: REQ-004 had been marked verified while no test read the data.

## Unit Tests

### TST-001 — A recipe needing scallions counts spring onions as available

- **Validates:** REQ-002 (criterion 5)
- **Component:** `lib/recommendation` → `missingIngredients`
- **Level:** unit

### TST-002 — Ties on missing count are ordered by the displayed English name

- **Validates:** REQ-002 (criterion 6), DES-003
- **Component:** `lib/recommendation` → `recommendDinner`
- **Level:** unit

### TST-003 — Ties are ordered by the displayed Italian name when the language is `it`

- **Validates:** REQ-002 (criterion 6), DES-003
- **Component:** `lib/recommendation` → `recommendDinner`
- **Level:** unit

### TST-004 — The recommendation ignores the shopping list

- **Validates:** REQ-002 (criterion 7)
- **Component:** `lib/recommendation` → `recommendDinner`
- **Level:** unit
- **Note:** the function has no shopping-list parameter; the test asserts that a recipe whose only "shopping" evidence is outside the pantry still reports the ingredient missing, and that the function's signature exposes no such input.

### TST-005 — A changed pantry changes the ranking on the next call

- **Validates:** REQ-002 (criterion 8)
- **Component:** `lib/recommendation` → `recommendDinner`
- **Level:** unit

### TST-006 — Adding missing ingredients to the shopping list leaves the ranking unchanged

- **Validates:** REQ-002 (criterion 9)
- **Component:** `lib/recommendation` + the sprint-1 contract
- **Level:** unit
- **Note:** asserts `recommendDinner` returns identical output for identical inputs across calls — no memoised or persisted state.

### TST-007 — An untagged recipe appears only with no filter selected

- **Validates:** REQ-002 (criterion 10)
- **Component:** `lib/recipe-filter` → `filterRecipes`
- **Level:** unit

### TST-008 — Twelve matches are capped at ten; seven matches are all shown

- **Validates:** REQ-002 (criterion 4)
- **Component:** `lib/recommendation` → `recommendDinner`
- **Level:** unit

### TST-009 — Zero-missing recipes rank ahead of any missing recipe

- **Validates:** REQ-002 (criterion 3)
- **Component:** `lib/recommendation` → `recommendDinner`
- **Level:** unit

### TST-010 — With the card's pantry, Mapo tofu (1 missing) ranks ahead of ratatouille (3 missing)

- **Validates:** REQ-002 (criterion 1), REQ-004
- **Component:** `lib/recommendation` → `recommendDinner` on a **synthetic fixture that encodes the card's numbers**
- **Level:** unit
- **Note:** the Mapo tofu fixture matches the real seed row; the ratatouille fixture is synthetic. TST-018 is the test that reads the real files (RVW-074).

### TST-011 — Every recipe carries a tag in all four categories

- **Validates:** REQ-004 (criterion 1)
- **Component:** `backup/data/recipes.json` + `recipe_tags.json`
- **Level:** unit (data integrity)

### TST-012 — No tag id exists outside the known fourteen

- **Validates:** REQ-004 (criterion 4)
- **Component:** `backup/data/tags.json` + `recipe_tags.json`
- **Level:** unit (data integrity)

### TST-015 — Missing ingredient names are reported in the active language

- **Validates:** REQ-002 (display), DES-003
- **Component:** `lib/recommendation` → `missingIngredients`
- **Level:** unit

### TST-016 — A recipe with no ingredient lines is never recommended

- **Validates:** REQ-002 (ranking boundary)
- **Component:** `lib/recommendation` → `recommendDinner`
- **Level:** unit

### TST-017 — Two synonyms of one ingredient count once

- **Validates:** REQ-002 (criterion 5)
- **Component:** `lib/recommendation` → `missingIngredients`
- **Level:** unit

### TST-018 — The real library filters and ranks through the product code

- **Validates:** REQ-004 (criteria 2, 3)
- **Component:** `recipe-tags.test.ts` — joins the real seed files into `Recipe[]` and calls `filterRecipes` / `recommendDinner`
- **Level:** unit (data + product code)
- **Note:** every returned recipe carries both selected tags, nothing carrying both is omitted, and adding a third category empties the result. Replaces the earlier data-only check that could not detect an omission (RVW-073).

### TST-019 — `pantryKey` canonical identity

- **Validates:** REQ-002 (criterion 5) — the matcher every missing count rests on
- **Component:** `lib/ingredients` → `pantryKey`
- **Level:** unit

### TST-013 — The extracted filter matches the original behaviour

- **Validates:** REQ-002 (criterion 2 — the filter half), REQ-005
- **Component:** `lib/recipe-filter` → `filterRecipes`
- **Level:** unit
- **Note:** written and green **before** the extraction (this is the "before" of the named refactor), then re-run unchanged after it.

## Policy Tests

### TST-011 · TST-012 · TST-036 — data integrity of the tag library

- **Validates:** REQ-004 (criteria 1, 2, 4), DEC-004
- **Component:** `backup/data/recipes.json`, `tags.json`, `recipe_tags.json`
- **Level:** unit (data integrity)
- **Implemented in:** `src/lib/recipe-tags.test.ts`
- **Note:** asserts all four categories present, no unknown tag ids, no duplicate pairs, no recipe with two diet tags, and that Vegetarian + Quick resolves to the card's two named recipes while adding Chinese empties it.

### TST-014 — `lib` never imports from `pages` or `components`

- **Enforces:** DES-001 / the Component Diagram's one-way dependency rule
- **Level:** policy (static scan — a source-text check, no runtime)
- **Note:** fails with the offending file and the rule. 5% of the pyramid, honoured in a single cheap test.

## Not tested this sprint, on purpose

| Requirement | Why not now | Where |
|---|---|---|
| REQ-002 criteria 1–4 (rendered list) | No screen exists until TASK-003 | sprint 2 |
| REQ-003 (shopping-list action) | TASK-004 is pool | sprint 2 |
| REQ-103 (ARM64 image) | TASK-008 is pool | sprint 2 |
| REQ-104 (visible save failure) | TASK-014 is pool; raised from RVW-020 | sprint 2 |
| REQ-001, REQ-005, REQ-006 | Behaviour exists; pinned by TASK-006/010 | sprint 2 |