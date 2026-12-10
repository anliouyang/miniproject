---
gse:
  type: test
  sprint: 2
  branch: gse/sprint-02/integration
  traces:
    derives_from: [TASK-003, TASK-004, TASK-006, TASK-008, TASK-014, TASK-019]
    implements: [REQ-001, REQ-002, REQ-003, REQ-005, REQ-102, REQ-103, REQ-104]
    decided_by: [DES-001, DES-002, DES-003, DEC-006, DEC-007, DEC-008]
  status: draft
  carried_from: 1
  created: "2026-12-10"
  updated: "2026-12-10"
---

# Test Definitions — Sprint 2

> Strategy and test data carried from sprint 1. TST definitions stay in the sprint
> that wrote them; sprint 2 adds its own (TST-020 onward).

## Test Strategy

- **Domain:** web
- **Pyramid target:** Unit 45% / Integration 35% / E2E 10% / Policy 10%
- **Coverage target:** ≥ 80% line coverage on the new pure modules (`lib/recipe-filter`, `lib/recommendation`) and on the sprint-2 integration surfaces — REQ-101 (scope widened by TASK-018 in a later cycle)
- **Framework:** vitest (+ `@vitest/coverage-v8`); `@testing-library/react` now used — sprint 1 installed it and left it unused
- **Rationale:** three reasons from this project — (1) sprint 2 finally renders, so the pyramid shifts up from unit-only toward integration; the card's own rule is "one integration test covering a filter change and the empty state"; (2) the top risk is the invisible coupling between the recommendation and the shopping list/pantry (REQ-002 criteria 7–9), which only a test that drives both stores can catch; (3) every Must requirement this sprint is expressed as a concrete number, so the cases stay literal.
- **Alternative considered:** keep the unit-only pyramid and trust unit tests to stand in for rendered behaviour — cheaper and faster. Excluded because an unrendered function proves nothing about the screen the demo shows (sprint 1 shipped a green suite and no visible feature). Consequence: **now**, integration/E2E cost a little more to write; **3 months**, the wiring defects that only appear when filter + ranking + store meet are caught before delivery; **1 year**, the split stays honest — pure logic fast, wiring covered where it can fail.
- **Revisit when:** CI lands (TASK-007, deferred to a later cycle by DEC-008) and the policy share can rise to include an audit gate; a HIGH quality gap is found in REVIEW.
- **CI:** still none this cycle — TASK-007 is deferred (DEC-008). The four commands run **locally**, now invoked from `Home&Food/` (TASK-019, REQ-102). When CI lands it will run in `Home&Food/` plus `npm audit --omit=dev --audit-level=moderate`.

## Test Data

- **Recipes, tags, pantry:** read from `Home&Food/backup/data/*.json` (53 recipes, 14 tags, tag links) — the same data the app seeds from, so a test cannot pass on data the app does not have.
- **The card's pantry fixture:** silken tofu, spring onions, doubanjiang, white rice, onion — built per test via the `pantry()` factory, never a shared mutable `Set` (RVW-071).
- **Synthetic fixtures** where the real data is inconvenient are built inline and clearly named as synthetic.
- **No network, no clock, no random values** in any test — every case is deterministic.
- **The data tests read the real seed files** (`recipe-tags.test.ts`) rather than fixtures, so a claim about the library cannot pass on data the app does not ship (RVW-030).

## Integration Tests (new this cycle)

### TST-020 — « Dinner tonight » renders the card's ranking

- **Validates:** REQ-002 (criterion 1)
- **Component:** the Planner's « Dinner tonight » section → `filterRecipes` + `recommendDinner`
- **Level:** integration
- **Note:** with the card's pantry, 10 recipes render and Mapo tofu (1 missing) precedes ratatouille (3 missing).

### TST-021 — A filter change narrows the list; an empty combination shows the empty state

- **Validates:** REQ-002 (criterion 2)
- **Component:** the « Dinner tonight » section + `FilterBar`
- **Level:** integration
- **Note:** the card's required single integration test — Vegetarian + Quick narrows to the two named recipes; adding Chinese shows the explicit empty state.

### TST-022 — A zero-missing recipe shows « can cook now »

- **Validates:** REQ-002 (criterion 3)
- **Component:** the « Dinner tonight » section
- **Level:** integration
- **Note:** with Sichuan pepper added to the pantry, Mapo tofu shows « can cook now ».

### TST-023 — The list caps at 10 when more match and shows all when fewer

- **Validates:** REQ-002 (criterion 4)
- **Component:** the « Dinner tonight » section
- **Level:** integration

### TST-024 — Adding a recipe's missing ingredients creates exactly one row

- **Validates:** REQ-003 (criterion 1)
- **Component:** the « Dinner tonight » action → the shopping list
- **Level:** integration

### TST-025 — Adding the same recipe again does not duplicate rows

- **Validates:** REQ-003 (criterion 2)
- **Component:** the add-missing action, against the uniqueness key chosen in DESIGN
- **Level:** integration

### TST-026 — A checked item survives a reload

- **Validates:** REQ-003 (criterion 3)
- **Component:** the shopping list + `localStorage`
- **Level:** integration

### TST-027 — A duplicate pantry name keeps one row (case-insensitive)

- **Validates:** REQ-001 (criteria 1, 2)
- **Component:** the pantry add path
- **Level:** integration

### TST-028 — Pantry rows survive a reload and a removal persists

- **Validates:** REQ-001 (criteria 3, 4)
- **Component:** the pantry + `localStorage`
- **Level:** integration

### TST-029 — The planner keeps its week slots across the recommendation work

- **Validates:** REQ-005 (criterion 1)
- **Component:** the Planner page, exercised after the recommendation is wired in
- **Level:** integration
- **Note:** the regression baseline is written and green **before** the refactor (TASK-006), then re-run unchanged after.

### TST-030 — The shopping list keeps its rows and check states

- **Validates:** REQ-005 (criterion 2)
- **Component:** the shopping list, after the recommendation is wired in
- **Level:** integration

### TST-031 — The recipes screen lists the same recipes as before

- **Validates:** REQ-005 (criterion 3)
- **Component:** the Recipes screen, unchanged
- **Level:** integration

### TST-032 — A forced write failure sets a visible error state

- **Validates:** REQ-104
- **Component:** `LocalDb.persist()` / the app shell error state
- **Level:** unit
- **Note:** forces the store write to throw and asserts an error state is set — not a console-only `warn`.

### TST-033 — The failure message renders in the app shell

- **Validates:** REQ-104
- **Component:** the app shell
- **Level:** integration

## E2E Tests (new this cycle)

### TST-034 — The ARM64 image builds from `Home&Food/` and serves the app

- **Validates:** REQ-103
- **Component:** `Home&Food/Dockerfile` (build context `Home&Food/`, DEC-007)
- **Level:** e2e
- **Note:** `docker build --platform linux/arm64 ./Home&Food` succeeds and the running container answers `GET /` with HTTP 200; a positive assertion over the image contents finds no secret.

## Policy Tests (new this cycle)

### TST-035 — The four checks and the audit run in `Home&Food/`

- **Validates:** REQ-102 (TASK-019)
- **Enforces:** DEC-007 / GAP-11 — the app directory is `Home&Food/`, not the repo root
- **Level:** policy (static scan — reads `git.pre_merge_check` and asserts the app path appears)
- **Note:** fails, with the offending config line, if the pre-merge check or the audit is invoked from a directory with no manifest.

## Deferred / not tested this cycle

| Requirement | Why not now | Where |
|---|---|---|
| REQ-006 (Restaurants hidden) | TASK-010 deferred to a later cycle (DEC-008) | later cycle |
| REQ-102 (CI parity form) | TASK-007 deferred to a later cycle (DEC-008); the local four-check form is verified by TST-035 | later cycle |

## Carried from sprint 1

TST-001…TST-019 stay defined in `docs/sprints/sprint-01/test-strategy.md` (unit + policy). They are re-run unchanged this cycle; TST-013 and TST-018 in particular continue to pin the extracted filter and the real-data library.
