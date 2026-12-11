---
gse:
  type: test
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

## Test Strategy

- **Domain:** web
- **Pyramid target:** Unit 40% / Integration 35% / E2E 10% / **Policy 15%** (raised from 10 — this cycle's deliverable is the proof layer itself: CI, coverage and audit gates)
- **Coverage target:** ≥ 80% line coverage measured over **`src/lib/**/*.ts`** (widened by TASK-018) — REQ-101; the threshold is enforced by `npm run test:coverage`, which is part of the delivered checks (a named CI step, DES-010). Measured at **82.75% lines** on delivery.
- **Framework:** vitest (+ `@vitest/coverage-v8`); `@testing-library/react` used
- **Rationale:** three reasons from this project — (1) cycle 3 delivers *evidence*, not features, so the pyramid shifts further toward policy: the gates (four checks, coverage, audit) are the product and must themselves be tested; (2) the top risk is the claim-vs-reality defect class that recurred both sprints (sprint 1's tautological tests; sprint 2's three false "verified"/"one identity" labels — DEC-010), so every new test must read **real shipped data** and every gate must be able to **fail**; (3) TASK-016 deliberately changes behaviour that REQ-005 froze, so the regression tests are updated **with** the change, not after it.
- **Alternative considered:** keep the pyramid and strategy unchanged and simply re-run the suite. Excluded because it proves nothing new — TASK-013/016/018 add untested behaviour, and the "98.64%" coverage number measures two files while `ingredients.ts` (432 lines) has no tests. Consequence: **now**, writing tests for logic that previously rode on two-files coverage costs a little time; **3 months**, the coverage number is honest and the pipeline goes red when a gate should; **1 year**, "green" means the four checks and the audit ran, not that a suite happened to pass.
- **Revisit when:** CI has run green for two cycles (TASK-007) and the audit gate is stable; a HIGH quality gap is found in REVIEW.
- **CI:** **lands this cycle** (TASK-007, unblocked by the TASK-017 toolchain upgrade). It will run typecheck, test, lint and build from `Home&Food/` (REQ-102) plus `npm audit --omit=dev --audit-level=moderate`; TST-072 asserts the workflow, TST-073 asserts the audit is clean.

## Test Data

- **Recipes, tags, pantry:** read from `Home&Food/backup/data/*.json` (53 recipes, 14 tags, tag links) — the same data the app seeds from, so a test cannot pass on data the app does not have.
- **The card's pantry fixture:** silken tofu, spring onions, doubanjiang, white rice, onion — built per test via the `pantry()` factory, never a shared mutable `Set` (RVW-071).
- **Synthetic fixtures** where the real data is inconvenient are built inline and clearly named as synthetic.
- **No network, no clock, no random values** in any test — every case is deterministic.
- **The data tests read the real seed files** (`recipe-tags.test.ts`) rather than fixtures, so a claim about the library cannot pass on data the app does not ship (RVW-030).
- **Malformed-payload fixtures (new):** TASK-013's tests build a backup payload with a deliberate type error (a string column delivered as an object) — the case that white-screened and persisted (RVW-022).

## Test Data

- **Recipes, tags, pantry:** read from `Home&Food/backup/data/*.json` (53 recipes, 14 tags, tag links) — the same data the app seeds from, so a test cannot pass on data the app does not have.
- **The card's pantry fixture:** silken tofu, spring onions, doubanjiang, white rice, onion — built per test via the `pantry()` factory, never a shared mutable `Set` (RVW-071).
- **Synthetic fixtures** where the real data is inconvenient are built inline and clearly named as synthetic.
- **No network, no clock, no random values** in any test — every case is deterministic.
- **The data tests read the real seed files** (`recipe-tags.test.ts`) rather than fixtures, so a claim about the library cannot pass on data the app does not ship (RVW-030).
- **Malformed-payload fixtures (new):** TASK-013's tests build a backup payload with a deliberate type error (a string column delivered as an object) — the case that white-screened and persisted (RVW-022).
