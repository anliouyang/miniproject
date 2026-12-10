---
gse:
  type: test
  sprint: 2
  branch: gse/sprint-02/integration
  traces:
    derives_from: []
    implements: []
    decided_by: []
  status: seeded
  carried_from: 1
  created: "2026-12-10"
  updated: "2026-12-10"
---

# Test Definitions — Sprint 2

> Strategy and test data carried from sprint 1. TST definitions stay in the sprint
> that wrote them; sprint 2 adds its own.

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

