---
gse:
  type: test
  sprint: 3
  branch: gse/sprint-03/integration
  traces:
    derives_from: [TASK-007, TASK-013, TASK-016, TASK-017, TASK-018]
    implements: [REQ-002, REQ-005, REQ-007, REQ-101, REQ-102, REQ-104]
    decided_by: [DEC-011]
  status: approved
  carried_from: 2
  created: "2026-12-11"
  updated: "2026-12-11"
---

# Test Definitions — Sprint 3

> Strategy and test data carried from sprint 2. TST definitions stay in the sprint
> that wrote them; sprint 3 adds its own (TST-062 onward). Sprint 1: TST-001…019;
> sprint 2: TST-045…060.

> **Ordering note.** Per the user's request, this strategy was refreshed **before** REQS and
> DESIGN for cycle 3 (same shape as sprint 2). Test cases below are derived from each task's
> acceptance criteria and its carried REQ; the REQS activity that follows will set the
> `Changed: sprint 3` markers and confirm the REQ-005 amendment implied by TASK-016.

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

## Unit Tests (new this cycle)

### TST-062 — A malformed restore payload is rejected and changes nothing

- **Validates:** REQ-007 (criterion 1; and criterion 4 — the message is plain-language and announced)
- **Component:** `client.local.restore()` — the payload validator, plus the `BackupDialog` error node
- **Level:** unit (+ a DOM assertion for the `role="alert"` / focus move, RVW-133)
- **Note:** a string column arriving as an object is rejected with a plain-language message (no table name, no "type"); the stored data is unchanged and no white screen is produced; the error node carries `role="alert"` and receives focus.

### TST-064 — `rescue()` cannot throw on a storage access failure

- **Validates:** REQ-007 (criterion 3)
- **Component:** `client.local.rescue()`
- **Level:** unit
- **Note:** `localStorage.getItem` throwing must be caught like every other access in the adapter.

### TST-065 — A selected tag carried by no candidate returns an empty list

- **Validates:** REQ-002 (criteria 10, 11 — RVW-043/048/049/050)
- **Component:** `filterRecipes` — the AND-group construction
- **Level:** unit
- **Note:** selecting a tag id no recipe carries must **narrow to empty**, not contribute no constraint and return a wider set (TASK-016).

### TST-066 — Category grouping comes from the tag catalogue, not the candidate list

- **Validates:** REQ-002 (RVW-043)
- **Component:** `filterRecipes` — the grouping source
- **Level:** unit

### TST-067 — `canonicalUnit` maps units to their canonical base

- **Validates:** REQ-101 (TASK-018)
- **Component:** `lib/ingredients` — `canonicalUnit`
- **Level:** unit (table-driven)

### TST-068 — `toBaseMeasure` converts a quantity to its base measure

- **Validates:** REQ-101 (TASK-018)
- **Component:** `lib/ingredients` — `toBaseMeasure`
- **Level:** unit (table-driven)

### TST-069 — `formatMeasure` renders a measure readably

- **Validates:** REQ-101 (TASK-018)
- **Component:** `lib/ingredients` — `formatMeasure`
- **Level:** unit (table-driven)

### TST-070 — `guessCategoryId` classifies an ingredient name

- **Validates:** REQ-101 (TASK-018)
- **Component:** `lib/ingredients` — `guessCategoryId`
- **Level:** unit (table-driven)

## Integration Tests (new this cycle)

### TST-063 — A valid backup payload still restores

- **Validates:** REQ-007 (criterion 2)
- **Component:** `client.local.restore()` + the UI
- **Level:** integration
- **Note:** the positive path — the validator must not reject well-formed data.

## Policy Tests (new this cycle)

### TST-071 — The coverage command enforces the threshold over the real scope

- **Validates:** REQ-101 / REQ-102 (TASK-018)
- **Enforces:** coverage ≥ 80% over `src/lib/**/*.ts`; the exclude set is exactly the justified list above; run by `npm run test:coverage`, which is a named CI step
- **Level:** policy — reads the **resolved config object** (`vitest.config.ts`) and `package.json`, not a text scan (a comment or a renamed key would defeat a scan — RVW-224)
- **Note:** fails if the include names a subset, if the exclusions differ from the justified set, if the threshold drops below 80, or if `test:coverage` is not wired into the workflow.

### TST-072 — The CI workflow runs the four checks and can fail

- **Validates:** REQ-102 (TASK-007)
- **Enforces:** typecheck, test, lint, build run from `Home&Food/` in the workflow; a deliberately broken ranking rule makes the run red
- **Level:** policy (static scan of the workflow file: the four commands are present and invoked in the app directory)
- **Note:** the card's "green in CI on the delivered commit" requirement. Must run after TASK-017/018 so it does not start red.

### TST-073 — No shipped dependency advisory remains

- **Validates:** REQ-102 (TASK-017)
- **Enforces:** `npm audit --omit=dev --audit-level=moderate` reports 0 for shipped dependencies; `npm audit --audit-level=high` reports 0
- **Level:** policy — **evidence is manual** (TCP-010/TCP-011 + the CI run). A runnable test would need the network, which the Test Data rule forbids in a test; the audit is run by the CI workflow, and TST-072 asserts that step exists.
- **Note:** the only *shipped* advisory before this cycle was i18next (moderate); the rest were dev-toolchain.

## Coverage excludes (justified — TASK-018 / REQ-101)

`coverage.include` is the whole logic tree `src/lib/**/*.ts`. Every excluded
module is **not pure logic** and has no test this cycle; the set is named here
and asserted exactly by TST-071, so broadening it is a deliberate edit, not a
way to keep the gate green (RVW-142).

| Excluded | Why |
|---|---|
| `local-db/types.ts` | type-only declarations — no runtime to cover |
| `supabase.ts` | dead module; TASK-010 deletes it (RVW-151) |
| `db.ts` | app wiring + the boot announce |
| `i18n.ts` | i18next singleton configuration |
| `storage.ts` | browser storage adapter (quota, serialisation) |
| `clipboard.ts` | browser clipboard adapter |
| `translate.ts` | network translation IO, never called at runtime |
| `shopping-export.ts` | file-download IO |
| `local-db/seed.ts` | imports the bundled JSON seed |

## Tests updated this cycle

| TST | Change | Reason |
|---|---|---|
| TST-054 | kept — behaviour unchanged | the planner slots are not affected by TASK-016 |
| TST-055 | kept — behaviour unchanged | the shopping list is not affected by TASK-016 |
| TST-056 | **updated** | REQ-005 criterion 3 is extended with the no-match-filter case (new behaviour from TASK-016); the unfiltered assertion is unchanged. REQ-005 is amended in the REQS activity. |

## Declared retroactively

| TST | Status |
|---|---|
| TST-061 | implemented in `Home&Food/src/lib/no-any-policy.test.ts` (REQ-102 / RVW-103) but never declared in a strategy file — declared here for completeness. |

## Deferred / not tested this cycle

| Requirement | Why not now | Where |
|---|---|---|
| REQ-006 (Restaurants hidden) | TASK-010 not selected into cycle 3 (out-ranked by severity; pool) | later cycle |
| REQ-103 container hardening (digest pin, unprivileged, trimmed context) | TASK-020/021/022 are pool `should`/`could`, not selected this cycle | later cycle |

## Carried from sprint 1 and sprint 2

TST-001…TST-019 (sprint 1, unit + policy) and TST-045…TST-060 (sprint 2, integration + e2e + policy) stay defined in their own sprint files. They are re-run unchanged this cycle except TST-056 (see above). TST-013 and TST-018 in particular continue to pin the extracted filter and the real-data library.
