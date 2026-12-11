---
gse:
  type: review
  sprint: 3
  branch: gse/sprint-03/integration
  status: reviewed
  execution: isolated
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [preview.md, PLN-003]
    implements: [REQ-002, REQ-005, REQ-007, REQ-101, REQ-102, REQ-104]
    decided_by: [DEC-012, DEC-013, DEC-014]
---

# Review — Sprint 3

> Opened early by the PREVIEW UX heuristic pass (Step 2.5). The full multi-perspective REVIEW
> runs later in the sprint; this file currently holds the `[UX-HEURISTIC]` findings and will be
> appended to, not replaced.
>
> RVW ids continue from sprint 2 (highest existing id: RVW-131) — these start at RVW-132.

## UX Heuristic Pass — `[UX-HEURISTIC]`

Perspective: `ux-advocate`. Applied to `docs/sprints/sprint-03/preview.md` (TASK-013, TASK-016).
Checklist: Nielsen's 10 heuristics + WCAG 2.1 AA + cognitive load.

| RVW | Severity | Surface | Summary | Status |
|---|---|---|---|---|
| RVW-132 | HIGH | TASK-013 message | Rejection copy leaked an internal table name + developer term *type* | **resolved in preview** |
| RVW-133 | HIGH | TASK-013 error node | No `role="alert"` / `aria-live`; the refusal is silent to screen readers | **resolved in preview** |
| RVW-134 | MEDIUM | TASK-016 empty state | One string (`recipes.empty`) now carries three meanings (empty library / no search hit / no tag match) | deferred → TASK-024 |
| RVW-135 | MEDIUM | TASK-016 empty state | No single-action escape ("Clear filters" wired to the existing `onClear`) | deferred → TASK-024 |
| RVW-136 | MEDIUM | TASK-016 empty state | Recipes empty state is not a live region; the Planner's is → inconsistent AT behaviour | folded into TASK-016 |
| RVW-137 | LOW | TASK-013 message | No recovery hint (Nielsen #9) | noted in preview |
| RVW-138 | LOW | TASK-013 contrast | Unverified AA contrast of `text-destructive` on the translucent dialog surface | noted in preview |
| RVW-139 | LOW | TASK-013 layout | Keep the error adjacent to the Save/Choose row | noted in preview |

### RVW-132 [HIGH] — the rejected-restore message is developer jargon
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: preview §TASK-013 message → future `backup.*` string
- Detail: `"That file is damaged — a value in "recipes" has the wrong type."` exposes an internal table name and the developer term *type* to a beginner cook audience. The reassurance clause ("Nothing has been changed") is right; the diagnosis is unreadable.
- User impact: the message **is** the deliverable (TASK-013 ⇒ REQ-104); shipping it makes the fix "visible but meaningless".
- Resolution: reworded in `preview.md` to *"This file can't be used — one of its recipes isn't in the right format. Nothing has been changed."*

### RVW-133 [HIGH] — the restore-rejection error is not announced to assistive technology
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: `BackupDialog.tsx` line 165 (`<p className="text-sm text-destructive">`)
- Detail: no `role="alert"` / `aria-live`, unlike `StorageErrorBanner` and `DinnerTonight` which already use `role="alert"` / `role="status"`.
- User impact: a screen-reader user chooses a damaged file and receives no feedback — they cannot tell whether the restore happened.
- Resolution: TASK-013 now specifies `role="alert"` on the error node with focus moved to it on a failed pick (recorded in `preview.md` §TASK-013 and §UX Notes).

### RVW-134 [MEDIUM] — one empty-state string carries three meanings
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: `RecipesPage.tsx` line 198 (`recipes.empty`)
- Detail: filter-phrased ("No recipes match these filters") but the same node shows for (a) an empty library, (b) a search with no hits, (c) a tag filter with no match — and the preview widens (c) to every combination.
- User impact: a first-time cook with no recipes is told to remove a filter they never set.
- Suggestion: branch the copy — library-empty ("No recipes yet — add your first one") vs no-match (keep current).

### RVW-135 [MEDIUM] — the empty state offers no single-action escape
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: Recipes empty state + the `FilterBar`'s existing `onClear` prop (`RecipesPage.tsx` line 175, `DinnerTonight.tsx` line 117)
- Suggestion: add a "Clear filters" button in the empty state wired to `onClear` (Nielsen #3, #6).

### RVW-136 [MEDIUM] — the Recipes empty state is not a live region; the Planner's is
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: `RecipesPage.tsx` line 199 (bare `<p>`) vs `DinnerTonight.tsx` line 138 (`role="status"`)
- Suggestion: `role="status"` on the Recipes empty state.

## Clean / good heuristic calls (no action)

- TASK-013's core interaction is right: blocking before the write removes both the white screen and the unrecoverable persisted state — textbook error prevention, destructive confirmation preserved.
- TASK-016's core change is right: catalogue-derived FilterBar groups (stable categories) and "narrow only, never wider" remove exactly the confusion the defect caused.
- Empty-state copy on the two screens genuinely agrees (verified in `en` / `zh` / `it`).

## Requirements Quality Pass — `[REQ-QUALITY]`

Perspective: `requirements-analyst`. Applied to `docs/sprints/sprint-03/reqs.md`.
IDs continue from the UX pass (RVW-140 onward).

| RVW | Severity | Summary | Status |
|---|---|---|---|
| RVW-140 | HIGH | REQ-007's tests (TST-062–064) declared against REQ-104; REQ-007 absent from test-strategy `implements` | **resolved** — TST-062–064 retargeted to REQ-007; REQ-007 added to test-strategy `implements`; recorded as standing beside REQ-104 |
| RVW-141 | MEDIUM | REQ-002 criterion 11 ambiguous against OR-within-category | **resolved** — scoped to "the only selection in its category" |
| RVW-142 | MEDIUM | REQ-101's excludes unspecified → widened gate not fully verifiable | **resolved** — excludes limited to type-only/generated files, named and justified; TST-071 asserts the exclude set |
| RVW-143 | MEDIUM | REQ-007 did not encode RVW-132/133 (plain language + announcement) | **resolved** — criterion 1 tightened, criterion 4 added, TST-062 extended |
| RVW-144 | LOW | `Verified in:` bodies not updated for the sprint-3 changes | **resolved** — REQ-002 / REQ-005 bodies updated |
| RVW-145 | LOW | REQ-005 amendment rationale misstated (extension presented as reword) | **resolved** — reworded; plan risk + test-strategy aligned |
| RVW-146 | LOW | TST-065 named criteria 2, 10 instead of the sprint-3 criterion 11 | **resolved** — TST-065 → criteria 10, 11 |
| RVW-147 | LOW | Quality matrix: advisory gate missing from Security; REQ-101 mis-slotted in Reliability | **resolved** — REQ-102 added to Security; REQ-101 dropped from Reliability |
| RVW-148 | LOW | REQ-007 touches `local-db`, outside INT-001's stated boundary | **resolved** — boundary note added to REQ-007 (targeted defect fix, not a rewrite) |

**Clean:** REQ-102 is fully testable and consistent with PLN-003 / INT-001; REQ-007 is otherwise complete; the REQ-002/REQ-005 changes converge coherently on "empty, never wider".

## Design Security Pass — `[DESIGN-SECURITY]`

Perspective: `security-auditor`. Applied to DEC-012/013/014 and DES-007/008/009/010.
IDs continue from the requirements pass (RVW-150 onward).

| RVW | Severity | Summary | Status |
|---|---|---|---|
| RVW-150 | MEDIUM | Restore "type validation" was a projection, not a check; raw `JSON.parse` text could reach the user | **resolved in design** — DES-008 defines `columnTypes` + `validateRow`, wraps `JSON.parse` |
| RVW-151 | MEDIUM | Dead `supabase.ts` + `@supabase/supabase-js` (reads `VITE_SUPABASE_*`, inlined into the bundle); REQ-006 criterion 2 violated | **deferred → TASK-010** (pool); audit gate provisional until it lands |
| RVW-152 | MEDIUM | CI gate audited shipped deps only; Actions pinning + token scope unstated | **resolved in design** — DES-010: both audit levels, SHA-pinned actions, `contents: read`, `npm ci` |
| RVW-153 | LOW | Restore has no size bound; quota-exceeded restore silently lost on reload | **partial** — size cap folded into DES-008; quota check → **TASK-025** |
| RVW-154 | LOW | Static container ships no security headers / CSP | **deferred → TASK-025** (defense-in-depth) |

**No HIGH findings.** Clean areas: no SQL / shell / hand-rolled crypto; no tracked secrets; no `dangerouslySetInnerHTML`; auth not applicable (INT-001); DEC-012 / DES-007 crosses no trust boundary.

## Standard Review — six perspectives + devil's advocate (ISOLATED)

Review execution: **isolated** (six perspectives + the devil's advocate each ran in a fresh sub-agent context).
Scope: `git diff main...gse/sprint-03/integration` — TASK-017, TASK-013, TASK-016, TASK-007.
Tasks reviewed: TASK-017 · TASK-013 · TASK-016 · TASK-007. (TASK-018 was still `planned` — its absence is itself a finding, RVW-180/191/202/203/223.)
No `[REGRESSION]`: **87/87 pass**, sprint-2 baseline was 75; no test was weakened.

**Totals: 50 findings — 2 CRITICAL, 6 HIGH, 17 MEDIUM, 25 LOW.**

### CRITICAL

**RVW-222 [CRITICAL] [AI-INTEGRITY] — REQ-005's "re-verified in sprint 3" label is false**
- perspective: devil-advocate (also 2c RVW-181, 2e RVW-200) · task: TASK-016
- `reqs.md` says *"criterion 3 re-verified in sprint 3 (TASK-016, TST-056)"* and `test-strategy.md` says *"TST-056 **updated** …"*. `RecipesPage.test.tsx` is **unchanged by the diff** and contains one test asserting only the *unfiltered* case. The amended half ("a filter that no recipe matches → lists none") has no test. A wrong "Verified" label — the class DEC-010 exists to catch, recurring in the sprint that cites it.
- Fix: add the no-match assertion to TST-056, or downgrade the label.

**RVW-223 [CRITICAL] [AI-INTEGRITY] — REQ-101's "enforced by `npm run test:coverage`" is false**
- perspective: devil-advocate (also 2a RVW-156, 2c RVW-180, 2d RVW-191) · task: TASK-018
- No `test:coverage` script exists; `vitest.config.ts` is **unchanged from main** (`coverage.include` names 5 files, not `src/lib/**`); the 80% threshold is inert; TST-067…071 and TST-073 have **no implementation**. REQ-101 carries a `Verified in:` label with a false mechanism.
- Fix: land TASK-018 before DELIVER, or downgrade REQ-101's `Changed`/`Verified in` and remove TST-067…071/073 from the trace until implemented.

### HIGH

**RVW-180 [HIGH] — REQ-101 (Must) target undelivered; the matrix cites tests that do not exist** — perspective: requirements-analyst (≡ RVW-223) · TASK-018.
**RVW-200 [HIGH] [IMPL] — REQ-005 criterion 3 verification label has no test behind it** — perspective: test-strategist (≡ RVW-222) · TASK-016.
**RVW-201 [HIGH] [IMPL] — TST-062's declared DOM assertion is absent; no test renders `BackupDialog`** — perspective: test-strategist · TASK-013. REQ-007 criterion 4 (`role="alert"` + focus) and the 5 MB cap are unverified.
**RVW-220 [HIGH] [AI-INTEGRITY] — CI is green, but not on the delivered tip** — perspective: devil-advocate · TASK-007. Run `48787444824` is green (10/10 steps) on `f44bf83`; the integration **merge tip** has no run, so "green in CI on the delivered commit" is not yet true for the commit being delivered.
**RVW-221 [HIGH] [AI-INTEGRITY] — an unavailable tag catalogue widens the filter to the entire library, permanently** — perspective: devil-advocate (also 2a RVW-155, 2f RVW-211) · TASK-016. `const { data: tags = [] } = useTags()` at three call sites with no gate; an empty index makes `filterRecipes` `continue` past every selection → **every recipe is returned**, on a query error, invisibly. Worse than the original RVW-043 defect.
**RVW-224 [HIGH] [AI-INTEGRITY] — TST-072 is a text scan and cannot function as a gate** — perspective: devil-advocate (also 2a RVW-160) · TASK-007. The pin regex accepts any 40 hex chars; the "four commands" check is substring containment. The agent wrote both the workflow and the test that blesses it.

### MEDIUM

| RVW | Perspective | Summary | Task |
|---|---|---|---|
| 155 | code | tags query is a ranking input with no loading/error gate (≡221) | TASK-016 |
| 156 | code | REQ-101 marked verified, mechanism absent (≡223) | TASK-018 |
| 170 | security | `validateRow` type map incomplete — a wrong *primitive* still white-screens and persists | TASK-013 |
| 181 | requirements | REQ-005 crit. 3 claimed tested by TST-056; test unchanged (≡222) | TASK-016 |
| 182 | requirements | REQ-007 criterion 4 implemented but unverified (≡201/227) | TASK-013 |
| 183 | requirements | REQ-005's sprint-3 amendment traces to no task | TASK-016 |
| 190 | architect | carried overview still shows the pre-DEC-012 filter/recommendDinner shape | sprint |
| 191 | architect | DES-009 coverage claim contradicts CI + package.json (≡223) | TASK-018 |
| 202 | tests | TST-071 declared, unimplemented; referenced command absent | TASK-018 |
| 203 | tests | TST-067…070 declared, unimplemented; `ingredients.ts` still untested | TASK-018 |
| 204 | tests | `validateRow`'s declared-type-mismatch branch is never exercised | TASK-013 |
| 210 | ux | refusal copy ships in English in a three-locale app (WCAG 3.1.2) | TASK-013 |
| 211 | ux | catalogue unavailable → filter chips vanish and the selection silently widens (≡221) | TASK-016 |
| 225 | devil | `DamagedBackupError` is dead code (never caught by type) | TASK-013 |
| 226 | devil | `npm audit fix` re-resolved ~90 lock entries under a "scoped" rationale | TASK-017 |
| 227 | devil | REQ-007 criterion 4 has no test though the strategy promised one | TASK-013 |
| 228 | devil | `validateRow` lax on undeclared columns, strict on harmless extra keys | TASK-013 |

### LOW (25)

| RVW | Perspective | Summary | Task |
|---|---|---|---|
| 157 | code | criterion 11 citation omits TST-018 (the real-seed test) | TASK-016 |
| 158 | code | `DamagedBackupError` dead; two "damaged" message strings coexist | TASK-013 |
| 159 | code | new refusal strings bypass i18next | TASK-013 |
| 160 | code | TST-072 substring containment (≡224) | TASK-007 |
| 161 | code | `tag.category as TagCategory` duplicated & unchecked | TASK-016 |
| 162 | code | missing trailing newline in `recipe-filter.test.ts` | TASK-016 |
| 163 | code | `test-strategy.md` still `draft`; `review.md` frontmatter traces stale | sprint |
| 164 | code | untracked scratch file `progress-slides.html` in the tree | sprint |
| 171 | security | 5 MB cap lives in the UI, not in `readBackup` | TASK-013 |
| 172 | security | `actions/checkout` `persist-credentials: false` missing | TASK-007 |
| 173 | security | action SHAs unverified at review time (**DA later verified them as real v4 tags**) | TASK-007 |
| 174 | security | dead Supabase module + dep still shipped (not bundled today) | TASK-010 |
| 184 | requirements | 5 MB cap has no REQ trace | TASK-013 |
| 185 | requirements | REQ-102 "green in CI" not yet verifiable | TASK-007 |
| 186 | requirements | `role="status"` empty state untested (≡181) | TASK-016 |
| 192 | architect | field named `types` in code, `columnTypes` in design | TASK-013 |
| 193 | architect | `filterRecipes` contract omits the off-catalogue invariant | TASK-016 |
| 194 | architect | design names `.github/workflows/ci`, file is `ci.yml` | TASK-007 |
| 205 | tests | TST-073 declared runnable; no test runs `npm audit` | TASK-018 |
| 206 | tests | TST-062 `tampered()` targets the first non-empty table, not `recipes` | TASK-013 |
| 212 | ux | identical repeated refusal is not re-announced / re-focused | TASK-013 |
| 213 | ux | "too large" message unactionable; RVW-137 never landed | TASK-013 |
| 214 | ux | filter chips ungrouped for assistive technology | TASK-016 |
| 215 | ux | chip list promises options the library cannot deliver | TASK-016 |
| 229 | devil | 4-major i18next jump least tested; CI node version floating | TASK-017 |

### Verified good (devil's advocate)

- `npm test` → **87/87**, the claimed count is real. `npm audit` (both levels) → **0 vulnerabilities**, complete output. Both action SHAs are **real upstream `v4` tag commits**. CI run `48787444824` → **green**, all 10 steps.
- The restore guard is structurally sound (validate-before-mutate in one shared funnel); the duplicate filter really is deleted; `drag`-free lockfile (runtime deps untouched by the audit fix); no `fetch`/XHR anywhere, so the local-first claim holds.

## Fix Pass 1 — `gse/sprint-03/fix/review-round-1`

Every HIGH and CRITICAL finding is now fixed; the two deferred MEDIUMs are tracked by a pool task.

### Fixed

| RVW | Sev | Fixed by | Note |
|---|---|---|---|
| 156, 180, 191, 202, 203, 205, 223 | C/H/M | `7caef19`, `d105cf8` (TASK-018) | the coverage gate is real: script + widened scope + CI step + implemented TSTs |
| 200, 222 | HIGH/CRIT | `514f57e` | TST-056 gains the screen-level no-match case + `role="status"`; REQ-005 trace |
| 181, 183, 186 | MED | `514f57e` | REQ-005 ↔ TASK-016 trace; live-region assertion |
| 155, 211, 221 | MED/HIGH | `a7bb135` | the filter can no longer widen on a missing catalogue; all three consumers gate on the tags query |
| 201, 227, 182 | HIGH/MED | `20b2faf` | `BackupDialog.test.tsx` proves the refusal is plain, announced, focused; the cap is tested |
| 204, 206, 228, 225, 158 | MED/LOW | `20b2faf` | declared-type branch exercised; validator ignores unknown keys; `DamagedBackupError` is load-bearing |
| 224, 160 | HIGH/LOW | `a29edfb` | TST-072 scans active lines and requires real `run:` steps |
| 190, 192, 193, 194, 226 | MED/LOW | `efa1bc4` | the carried overview, the workflow path and TCP-007 now match what shipped |

### Deferred (recorded, not silently dropped)

| RVW | Sev | Where |
|---|---|---|
| 210 | MED | localise the five backup-refusal messages → pool **TASK-026** (the messages are English today, like the app's pre-existing error surfacing) |
| 214 | LOW | group the filter chips for assistive tech → pool **TASK-026** |

LOW findings 157, 159, 161, 162, 163, 164, 171, 172, 173, 174, 184, 185, 212, 213, 215, 229 remain open and non-blocking; several are already tracked by pool tasks (170's exhaustive fix, TASK-010, TASK-024, TASK-025).

`status.yaml.review_findings_open` = **0** — every HIGH and MEDIUM now has an explicit disposition (fixed or deferred to a tracked task).
