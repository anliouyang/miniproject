---
gse:
  type: test
  sprint: 3
  branch: gse/sprint-03/integration
  traces:
    derives_from: []
    implements: []
    decided_by: []
  status: seeded
  carried_from: 2
  created: "2026-12-11"
  updated: "2026-12-11"
---

# Test Definitions — Sprint 3

> Seeded by `/gse:compound` Step 4.5 — Sprint Consolidation (Full mode), carried from sprint 2.
> Only the `## Test Strategy` and `## Test Data` sections are carried. TST definitions stay in
> the sprint where they were written (sprint 1: TST-001…019; sprint 2: TST-045…060). The first
> activity that edits this file sets `status: draft`.

## Test Strategy

- **Domain:** web
- **Pyramid target:** Unit 45% / Integration 35% / E2E 10% / Policy 10%
- **Coverage target:** ≥ 80% line coverage on the new pure modules (`lib/recipe-filter`, `lib/recommendation`) and on the sprint-2 integration surfaces — REQ-101 (scope widened by TASK-018 in a later cycle)
- **Framework:** vitest (+ `@vitest/coverage-v8`); `@testing-library/react` now used — sprint 1 installed it and left it unused
- **Rationale:** three reasons from this project — (1) sprint 2 finally rendered, so the pyramid shifted up from unit-only toward integration; the card's own rule is "one integration test covering a filter change and the empty state"; (2) the top risk is the invisible coupling between the recommendation and the shopping list/pantry (REQ-002 criteria 7–9), which only a test that drives both stores can catch; (3) every Must requirement is expressed as a concrete number, so the cases stay literal.
- **Alternative considered:** keep the unit-only pyramid and trust unit tests to stand in for rendered behaviour — cheaper and faster. Excluded because an unrendered function proves nothing about the screen the demo shows (sprint 1 shipped a green suite and no visible feature). Consequence: **now**, integration/E2E cost a little more to write; **3 months**, the wiring defects that only appear when filter + ranking + store meet are caught before delivery; **1 year**, the split stays honest — pure logic fast, wiring covered where it can fail.
- **Revisit when:** CI lands (TASK-007, deferred to a later cycle by DEC-008) and the policy share can rise to include an audit gate; a HIGH quality gap is found in REVIEW.
- **CI:** still none this cycle — TASK-007 is deferred (DEC-008). The four commands run **locally**, now invoked from `Home&Food/` (TASK-019, REQ-102). When CI lands it will run in `Home&Food/` plus `npm audit --omit=dev --audit-level=moderate`.

## Test Data

- **Recipes, tags, pantry:** read from `Home&Food/backup/data/*.json` (53 recipes, 14 tags, tag links) — the same data the app seeds from, so a test cannot pass on data the app does not have.
- **The card's pantry fixture:** silken tofu, spring onions, doubanjiang, white rice, onion — built per test via the `pantry()` factory, never a shared mutable `Set` (RVW-071).
- **Synthetic fixtures** where the real data is inconvenient are built inline and clearly named as synthetic.
- **No network, no clock, no random values** in any test — every case is deterministic. (RVW-101 corrected a 2099 fixture date to a relative one.)
- **The data tests read the real seed files** (`recipe-tags.test.ts`) rather than fixtures, so a claim about the library cannot pass on data the app does not ship (RVW-030).
