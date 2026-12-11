---
gse:
  type: review
  sprint: 2
  branch: gse/sprint-02/integration
  status: done
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [PLN-002]
    implements: []
    decided_by: []
---

# Review — Sprint 2

**Review execution:** isolated (six perspectives, one sub-agent each) · **DA execution:** isolated
**Scope:** `main..gse/sprint-02/integration` (49 files) · tasks TASK-019, TASK-006, TASK-003, TASK-004, TASK-014, TASK-008
**Perspectives:** code-reviewer, security-auditor, requirements-analyst, architect, test-strategist, ux-advocate, devil-advocate

## Summary

**42 findings — 2 HIGH, 15 MEDIUM, 25 LOW.** Test evidence: all six tasks `pass` (58/58 tests; regression scan clean). Security: no HIGH/MEDIUM. The two HIGH findings are not missing tests — they are **false claims in governing artefacts** (the devil's advocate reframed what the standard perspectives found as symptoms).

---

## HIGH

### RVW-089 [HIGH] — REQ-001 is marked "verified in sprint 2" but no test covers the pantry
- **perspective:** requirements-analyst, test-strategist, devil-advocate
- **location:** `docs/sprints/sprint-02/reqs.md` (REQ-001 `Verified in:`, matrix row) · `test-strategy.md` TST-052/053
- **finding:** TST-052 and TST-053 (REQ-001 criteria 1–4: case-insensitive identity, duplicate add, reload persistence, removal) are declared and implemented nowhere. TASK-006's `regression-baseline.test.ts` drives the planner and shopping list only. The `Verified in: sprint 2 (TASK-006)` label rests on a test that does not exercise the requirement.
- **suggestion:** implement TST-052/TST-053, or change REQ-001's `Verified in:` and the matrix to "unverified — pending". Do not leave a Must requirement asserting a verification with no test.

### RVW-090 [HIGH] — DEC-009 / DES-005 "one identity governs the table" is false for the app's own write paths
- **perspective:** code-reviewer, architect, devil-advocate
- **location:** `Home&Food/src/hooks/useShoppingList.ts` (`addManual` ~82–113, `rename` ~116–133) vs `shopping-list-action.ts` 68–84 · `design.md` · DEC-009
- **finding:** the design decision and TCP-004 assert one identity governs `shopping_list_items`. In fact `addManual` inserts a row with **no `item_key`** (NULL never collides under `checkUnique`), and `rename` mutates `name_en` without re-deriving `item_key`. A manual "Sichuan pepper" row plus an add-missing press for the same ingredient → **two rows** — the duplicate REQ-003 forbids. The unique index only governs the auto and add-missing paths.
- **suggestion:** write `item_key = pantryKey(name_en)` in `addManual`, re-key on `rename` (or block key-crossing renames); or downgrade DEC-009/DES-005/design.md and TCP-004 to "one identity governs the auto and add-missing paths" and file the manual-path re-key as a follow-up. The current wording is false certainty.

---

## MEDIUM

### RVW-091 [MEDIUM] — `addMissingToShoppingList` re-derives identity from display text
- **perspective:** architect · **location:** `shopping-list-action.ts` 49–76
- **finding:** the action maps `missingIngredients` (language-dependent display strings) back to lines via `find(l => displayName(l, lang) === shown)`. Two distinct ingredients sharing a display string in the active language collapse to the first line; the second is silently dropped. The `missingIngredients` contract explicitly warns against using display text as identity.
- **suggestion:** return the canonical key from `missingIngredients` (or a sibling) and build the upsert from keys directly.

### RVW-092 [MEDIUM] — The add-missing action's failure is silent in the UI (contradicts REQ-104)
- **perspective:** code-reviewer, architect, devil-advocate · **location:** `DinnerTonight.tsx` 53–57
- **finding:** the mutation has `onSuccess` but no `onError`; a thrown store error is swallowed by React Query. REQ-104 says a failure is "never silent", yet this new write path ships a silent failure (complaisance).
- **suggestion:** `onError` → `reportStorageError("write-failed", e)` or a row-level message; add a test.

### RVW-093 [MEDIUM] — TST-056 unimplemented while REQ-005 is marked "verified in sprint 2"
- **perspective:** requirements-analyst, test-strategist, devil-advocate · **location:** `test-strategy.md` TST-056 · `reqs.md` REQ-005
- **finding:** REQ-005 criterion 3 (recipes screen lists the same recipes) is unimplemented; criteria 1–2 (TST-054/055) are covered. Partial coverage presented as full — the refactor moved `filterRecipes` out of `RecipesPage`, the exact surface the requirement protects.
- **suggestion:** implement TST-056, or mark REQ-005 "partially verified (criterion 3 pending)".

### RVW-094 [MEDIUM] — REQ-002 criterion 2 verified only by positive examples
- **perspective:** requirements-analyst, test-strategist · **location:** `DinnerTonight.test.tsx` 81–98
- **finding:** criterion 2 requires "every listed recipe carries both tags, no recipe carrying both is omitted"; TST-046 asserts only that the two named recipes appear. A list with a wrong extra recipe would pass.
- **suggestion:** assert set equality against the expected Vegetarian∩Quick set.

### RVW-095 [MEDIUM] — Coverage scope does not match the declared target
- **perspective:** test-strategist · **location:** `Home&Food/vitest.config.ts`
- **finding:** the strategy claims ≥80% coverage on the new pure modules *and the sprint-2 integration surfaces*, but `coverage.include` lists only `recipe-filter.ts` and `recommendation.ts`; the new modules are unmeasured.
- **suggestion:** extend `coverage.include` to the touched `lib` modules, or correct the strategy claim.

### RVW-096 [MEDIUM] — Requirements carry no REQ→TST links
- **perspective:** requirements-analyst · **location:** `reqs.md` (`tested_by (—)`, empty matrix `Tests` column)
- **finding:** every REQ has `tested_by (—)` though TST-045…060 exist; REQ-001 names `tested_by (TASK-006)` — a task id where a TST id belongs. Coverage cannot be checked mechanically.
- **suggestion:** populate `tested_by` and the matrix `Tests` column with the TST ids.

### RVW-097 [MEDIUM] — Design Architecture Overview / Component Diagram not updated for the sprint-2 modules
- **perspective:** architect · **location:** `design.md` 22–66
- **finding:** DES-004/005/006 add `DinnerTonight`, `shopping-list-action`, `storage-error`, `StorageErrorBanner`, `migrations` and the `useStorageError` hook; the structural views still show only `recipe-filter`/`recommendation`/`ingredients` and say "sprint 1 adds two pure modules".
- **suggestion:** update the Component Diagram and Architecture Overview this sprint.

### RVW-098 [MEDIUM] — « Add missing » gives no confirmation and no path to the list
- **perspective:** ux-advocate · **location:** `DinnerTonight.tsx` 121–132
- **finding:** pressing the action changes nothing on screen (the ranking deliberately doesn't change); no toast, no inline "added", no link to the shopping list. The cook cannot tell the press worked.
- **suggestion:** inline row confirmation and/or a toast, plus a "View list" link; mark the row as added so a second press is visibly a no-op.

### RVW-099 [MEDIUM] — Loading / empty / error collapsed into one misleading state
- **perspective:** ux-advocate · **location:** `DinnerTonight.tsx` 34–35, 91–97
- **finding:** `data = []` while loading → the section renders "remove a filter" on first paint, on a query error, and when the library is genuinely empty. `RecipesPage` (and the other pages) branch on `isLoading`/`isError`; this section does not.
- **suggestion:** branch on `isLoading` (skeleton) and `isError` before the empty state.

### RVW-100 [MEDIUM] — REQ-003 criterion 3 proven only at store level, not through the app's write path
- **perspective:** devil-advocate · **location:** `shopping-list-action.test.ts` 120–138
- **finding:** TST-051 ticks via `db.from(...).update()` directly; the real toggle mutation and the upsert merge (`{...existing, ...input}`, client.ts 686–708) are never exercised together, so "checked is not reset on re-add" is unproven through the real path.
- **suggestion:** tick via the real toggle, re-press add-missing, assert `checked` still true.

### RVW-101 [MEDIUM] — The 2099 fixture date is a latent time dependency; its confidence tag is miscalibrated
- **perspective:** devil-advocate · **location:** `regression-baseline.test.ts` 123 · TCP-002 note
- **finding:** the fixture plans a meal dated 2099-01-01 so `regenerateShoppingList` treats it as future. A clock ahead of 2099 (or a pinned CI date) silently changes which rows are "desired" without failing loudly. Labelling it "P15 High" overstates certainty.
- **suggestion:** use a relative date (`addDays(today, 30)`).

### RVW-102 [MEDIUM] — "No secret is baked into the image" is shape-matched, not value-matched
- **perspective:** devil-advocate · **location:** `TCP-006-task-008.md` · REQ-103
- **finding:** the container check matched the secret's *shape* (Supabase host, `VITE_SUPABASE*`, JWT-shaped tokens) because a guard blocked reading `.env.local`; the literal values were never compared. The mechanism (`.dockerignore`, gitignored file) is sound, but the claim as worded is asserted, not verified.
- **suggestion:** restate REQ-103's evidence honestly, or grep the built `dist/` for the actual key value in a controlled run.

### RVW-103 [MEDIUM] — "No new `any`" (REQ-102) is asserted, not measured
- **perspective:** devil-advocate · **location:** REQ-102 target · all TCP campaigns
- **finding:** REQ-102 measures "the count of new `any` types"; no campaign records a count. A `tsc` pass does not prove zero new `any`.
- **suggestion:** add a policy check (grep `: any` / `as any` over the sprint diff) or drop the metric.

### RVW-104 [MEDIUM] [AI-INTEGRITY] — Review-process gap: no systematic audit of "Verified in" labels
- **perspective:** devil-advocate · **location:** review method
- **finding:** the six perspectives caught individual unimplemented tests but trusted the `Verified in:` / matrix labels. RVW-089 and RVW-093 are the same defect class; RVW-090 is a third instance. A sweep "for each `Verified in:` and each DEC claim, name the test or evidence that makes it true" would have caught all three.
- **suggestion:** add this sweep as a review step.

### RVW-105 [MEDIUM] — Shopping-list dismissals are silently cleared on upgrade
- **perspective:** devil-advocate (Moderate confidence, escalated) · **location:** TCP-004 inform-tier #2 · `shopping-list.ts`
- **finding:** moving `shopping_dismissals.item_key` onto the canonical key clears old-format records on the next regeneration — a user's refused ingredients reappear. Presented as benign; it is user-visible data loss on upgrade.
- **suggestion:** migrate dismissals rather than clear them, or document the upgrade effect in the release notes.

---

## LOW (25)

| ID | Finding | Perspective |
|---|---|---|
| RVW-106 | Migration idempotence edge: a row with empty `name_en` folds to `item_key: ""` and is re-processed every boot | architect, security |
| RVW-107 | TST-059 (ARM64 image) declared `e2e` but only manually verified | requirements, tests |
| RVW-108 | `ingredientKey(name_en, unit)` left dead after DEC-009 | architect |
| RVW-109 | `displayName` duplicated between `recommendation.ts` and `shopping-list-action.ts`; a fragile display-text round-trip | code |
| RVW-110 | Two full store writes on first boot | code |
| RVW-111 | Boot-time migration wiring not exercised by a test | code |
| RVW-112 | `read-failed` kind declared but never emitted; the banner does not branch on kind | architect |
| RVW-113 | A `lib/` test imports `@/hooks` at runtime (passes only because the policy test excludes `*.test.*`) | architect |
| RVW-114 | Test-name → TST- mapping gaps (migration suite, two criterion tests) | tests |
| RVW-115 | Uncovered ranking branch; only a `lines` threshold, no `branches` | tests |
| RVW-116 | TST-048 asserts hardcoded seed counts | tests |
| RVW-117 | `PlannerPage` wiring not covered at page level | tests |
| RVW-118 | `design.md` `tested_by` empty despite DES-004/005/006 being tested | requirements |
| RVW-119 | REQ-104's "manual quota check" has no recorded evidence | requirements |
| RVW-120 | Base images are mutable tags, not digest-pinned (supply chain) | security |
| RVW-121 | Runtime container runs nginx as root | security |
| RVW-122 | `.dockerignore` admits the whole `backup/` tree; only `backup/data/` is needed | security |
| RVW-123 | Italian plural wrong for 1 missing ("1 mancanti") | UX |
| RVW-124 | Missing-ingredient list separator hardcoded (`, `) | UX |
| RVW-125 | Long "missing" lines have no clamp/wrap policy | UX |
| RVW-126 | One pending mutation disables every row's action | UX |
| RVW-127 | Storage-error banner has no dismiss or action control | UX |
| RVW-128 | Row action touch target 36px (below 44px guidance) | UX |
| RVW-129 | Informational a11y nits (decorative icons, fixed title id) | UX |
| RVW-130 | Migration re-scans all rows on every boot (no schema-version gate) | devil-advocate |
| RVW-131 | REQ-006 (Should) has no test — nav cleanup deferred (DELIVER soft guardrail, 2026-12-11) | requirements |

---

## AI Integrity Findings

`DA execution: isolated`. The devil's advocate reframed two standard findings as **false claims** rather than gaps (RVW-089, RVW-090), both **Verified** by direct code/artefact reading, and identified the review-process gap RVW-104. No hallucinated APIs or libraries were found; all imports resolve. No CRITICAL (no "Verified-but-wrong" claim).

## Triage

| Task | HIGH | MEDIUM | Status → |
|---|---|---|---|
| TASK-019 | 0 | 0 | **reviewed** |
| TASK-006 | 1 (RVW-089) | 1 (RVW-093) | **fixing** |
| TASK-003 | 0 | 3 (RVW-094, 098, 099) | **fixing** |
| TASK-004 | 1 (RVW-090) | 4 (RVW-091, 092, 100, 105) | **fixing** |
| TASK-014 | 0 | 0 | **reviewed** |
| TASK-008 | 0 | 1 (RVW-102) | **fixing** |
| artefact/process (RVW-095..097, 101, 103, 104) | — | — | fix via `/gse:fix` |

Recommend `/gse:fix` before delivery (2 HIGH + 15 MEDIUM).

---

## Resolution — fix pass, round 1 (HIGH + MEDIUM)

| Finding | Sev | Fixed by |
|---|---|---|
| RVW-089 | HIGH | `000fa2b` — TST-052/053 pantry tests implemented |
| RVW-090 | HIGH | `77bf5fa` — manual write paths now carry `item_key` |
| RVW-091 | MED | `6ec09cc` — upsert built from canonical keys, not display text |
| RVW-092 | MED | `8b712a4` — add-missing failure surfaced |
| RVW-093 | MED | `aefd81c` — TST-056 recipes-screen baseline |
| RVW-094 | MED | `f633e93` — TST-046 asserts set equality |
| RVW-095 | MED | `a7b4459` — coverage scope widened to the new modules |
| RVW-096 | MED | *(this commit)* — REQ→TST links populated in `reqs.md` |
| RVW-097 | MED | *(this commit)* — design component diagram updated |
| RVW-098 | MED | `3b9f2bf` — row confirmation + "View list" link |
| RVW-099 | MED | `9c50cbd` — distinct loading / error / empty states |
| RVW-100 | MED | `5a714bd` — criterion 3 proven through the real toggle |
| RVW-101 | MED | `b6dfca2` — relative fixture date |
| RVW-102 | MED | *(this commit)* — REQ-103 evidence restated honestly |
| RVW-103 | MED | `8d2c72b` — "no new `any`" policy test |
| RVW-104 | MED | *(this commit)* — DEC-010 review-audit step |
| RVW-105 | MED | `6052ed0` — dismissals migrated, not cleared |

All HIGH and MEDIUM findings are `status: fixed` (17 of 17). The 25 LOW findings remain **open** — deferred to the pool; `review_findings_open` counts HIGH+MEDIUM only → **0**.
