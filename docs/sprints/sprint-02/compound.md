---
gse:
  type: compound
  sprint: 2
  status: done
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [PLN-002, RVW-104, DEC-010]
---

# Compound — Sprint 2

> **Alignment report:** [alignment.md](alignment.md) — requirements ↔ tests check and next-sprint carry-over, written by `/gse:compound` Step 4.5 — Sprint Consolidation (Full mode).

## Axe 1: Project Capitalization

_What was learned during this sprint that improves future production._

### What Went Well

| Item | Impact | Reusable? |
|------|--------|-----------|
| The regression baseline (TASK-006) landed second, before the recommendation UI touched shared code | Planner + shopping-list behaviour was pinned green before the refactor; REQ-005's "keep working" claim is proven, not asserted | Yes — write the baseline green before touching shared code |
| TASK-003's acceptance tests, written from REQ-002's card numbers, found a **latent sprint-1 defect** (RVW-046 comparator regression: `recommendDinner` returned an unsorted list; sprint-1 tests used 1–2 element arrays and passed by luck) | A shipped ranking bug was caught before the demo and fixed with a multi-element regression test | Yes — an acceptance test with realistic cardinality finds what small-array unit tests miss |
| The `gse-backup/sprint-02-*-deleted` tags taken before branch cleanup (class-2 backup) preserved `progress-slides.html` after it was swept into a commit and then removed at delivery | A user artefact was recovered with no data loss (`git show <backup-tag>:progress-slides.html`) | Yes — tag before deleting a branch that may hold stray work |
| All six tasks delivered: 12/12 points, 75 tests green, tagged `v0.2.0`; 17/17 HIGH+MEDIUM findings cleared in a single fix round | Sprint goal met end-to-end; delivery blocked on nothing | — |

### What Could Be Improved

| Item | Root Cause | Action |
|------|-----------|--------|
| Two governing artefacts carried **false claims**: REQ-001 "verified in sprint 2" with no pantry test (RVW-089) and DEC-009/DES-005 "one identity governs the table" untrue for the manual write paths (RVW-090) | No step audited a label against a covering test; the six perspectives found missing tests but trusted the `Verified in:` / DEC labels | DEC-010 — a standing review step that names the test behind every "verified" label; plus the deterministic TST-coverage check |
| `git add -A` swept an **untracked user file** (`progress-slides.html`) into the TASK-014 closure commit (`af2aff2`), untracked later (`462a0af`) | State commits and user artefacts share one working tree; broad staging in PRODUCE | Stage by explicit path in PRODUCE; keep user artefacts out of the sprint tree |
| `test-strategy.md` stayed `status: draft` through delivery — a recurrence of sprint-1 theme 6a | Status set when the file was first written, not when the Gate approved it | Set an artefact's status at Gate approval (already `review.custom_checks[4]`) |
| `reqs.md` carried no REQ→TST links (RVW-096); the design component diagram was stale for the sprint-2 modules (RVW-097) | Carry-over artefacts edited by hand, not re-rendered from the matrix | Both fixed this sprint in FIX; run the traceability check before DELIVER |
| Activity order was overridden without a Gate: `/gse:tests --strategy` ran before REQS approval and before DESIGN/PREVIEW, and PRODUCE (TASK-019) ran before DESIGN/PREVIEW | User request to proceed; recorded in `plan.yaml` scope changes, not as a DEC- | Keep the canonical order unless the user explicitly overrides, and record the override as a decision |
| The `status.yaml` review note says "44 findings (2 HIGH, 17 MEDIUM, 25 LOW)" while `review.md` — the artefact — says **42 (2 HIGH, 15 MEDIUM, 25 LOW)** | A free-text state note drifted from the artefact it summarizes | Prefer the artefact; write state notes from the artefact, not from memory |

### Patterns Discovered

1. **Acceptance-test-first on a rendered feature surfaces upstream defects.** TASK-003's integration tests exercised `recommendDinner` with more than two elements and exposed the sprint-1 comparator bug that unit tests with 1–2 element arrays could not. Realistic cardinality is a test-design property, not an afterthought.
2. **A backup tag before branch deletion is a recoverable safety net.** The `gse-backup/sprint-02-*-deleted` tags preserved an accidentally-committed user file; recovery was a single `git show`. Cheap insurance for a destructive cleanup step.
3. **One canonical key governs a table.** DEC-009/DES-005 key `shopping_list_items` on `pantryKey(name_en)` with a unique index and a backfill migration, so idempotence is a property of the *write*, not a read-then-write check. Its failure mode — manual write paths bypassing the key (RVW-090) — is the lesson: a canonical identity only holds if *every* write path derives it.
4. **A single app-shell error surface above every screen** (DES-006). `LocalDb.persist()` signals one banner state instead of per-screen error handling; REQ-104 ("a failed save is visible, never silent") is satisfied once, globally.

### Best Practices Confirmed

1. **Write the regression baseline green before the refactor, re-run it unchanged after** (TASK-006, TST-054/055) — the card's own "one named refactor with tests before and after", honoured literally.
2. **Tests read the real seed files, not fixtures** (carried from sprint 1) — REQ-004's completeness claim still cannot pass on data the app does not ship.
3. **The adversarial pass reframes findings, not just adds them.** The devil's advocate turned two standard "missing test" findings into "**false claims**" (RVW-089/090) and named the review-process gap itself (RVW-104). Reframing the label as the defect is what produced DEC-010.
4. **Honest evidence wording.** RVW-102 forced REQ-103's no-secret evidence to be restated as *shape-matched, not value-matched*; RVW-105 recorded upgrade-time data loss rather than calling it benign. Both are recorded as known issues in the release notes.

### Technical Debt

| Debt item | Impact | Remediation |
|-----------|--------|-------------|
| 25 LOW review findings open (a11y target, base-image digest pinning, unprivileged nginx, build-context trimming, migration re-scan on every boot, dead `ingredientKey`, display-name duplication, a11y nits) | Hardening and UX polish deferred | Tracked in `review.md`; several map to pool tasks (TASK-012, TASK-015, TASK-016, TASK-017, TASK-018) |
| CI (REQ-102's automated form) deferred | The four checks run locally only; no push/PR gate | TASK-007 (pool, deferred by DEC-008) |
| Coverage gate not enforced; `coverage.include` scope | "≥ 80%" is asserted, not run in the four checks | TASK-018 (pool) |
| 2 critical + 4 high toolchain advisories; 1 moderate in a **shipped** dependency (`i18next`) | Audit gate would go red; one shipped advisory | TASK-017 (pool) |
| REQ-006 (Restaurants hidden) not delivered | A Should requirement has no test | TASK-010 (pool, deferred by DEC-008) |
| Paragraph-shaped ingredient lines in seed data | Corrupts the demo's missing-ingredient display | TASK-011 (pool) |
| Backup restore accepts wrong types and persists them | A malformed payload white-screens across reloads | TASK-013 (pool) |
| A selected tag no candidate carries *widens* the filter (inherited) | Filter honesty gap outside this sprint's scope | TASK-016 (pool) |
| No accessibility target for the recommendation screen | Declared gap with no decision behind it | TASK-012 (pool) |
| REQ-101 has no TST (`AUD-001`, MEDIUM) | Coverage NFR verified by running, not by a test artefact | Mint a policy TST or reclassify as a process requirement (see alignment.md) |

### Learning Notes Generated

**None new.** LRN-001 (`docs/learning/tests-as-evidence.md`, sprint 1) was **reinforced** rather than extended — this sprint gave the concept a worked example (a real defect found by acceptance tests) and a second failure mode (false "verified" labels). See Axe 3.

## Axe 2: Methodology Capitalization

_What worked and what did not in the GSE-One methodology itself this sprint._

### Observations Gathered

| # | Observation | Source | Theme | Severity |
|---|-------------|--------|-------|----------|
| 1 | REQ-001 marked "verified in sprint 2" with no test covering the pantry (TST-052/053 declared, implemented nowhere) | RVW-089 | claim-audit | HIGH |
| 2 | DEC-009 / DES-005 "one identity governs the table" false for the app's own manual write paths (`addManual` inserts no `item_key`; `rename` does not re-key) | RVW-090 | claim-audit | HIGH |
| 3 | REQ-005 "verified in sprint 2" while criterion 3 (TST-056) is unimplemented | RVW-093 | claim-audit | MEDIUM |
| 4 | Review-process gap: no systematic audit of `Verified in:` / DEC claims against a covering test | RVW-104 | claim-audit | MEDIUM |
| 5 | REQ-103 "no secret in the image" is shape-matched, not value-matched (the literal values were blocked) | RVW-102 | evidence calibration | MEDIUM |
| 6 | REQ-102 "no new `any`" asserted, never measured (no campaign records a count) | RVW-103 | evidence calibration | MEDIUM |
| 7 | Sprint-1 feature branches were **stacked**, not forked from integration (DEC-005); state files live on the feature branch, so every branch carries state commits | DEC-005, review.custom_checks[1] | branch/state topology | MEDIUM |
| 8 | `git add -A` swept an untracked user file (`progress-slides.html`) into `af2aff2`; delivery-time loss recovered from a backup tag | commits `af2aff2`/`462a0af`, backup tags | working-tree hygiene | MEDIUM |
| 9 | `/gse:tests --strategy` ran before REQS approval and before DESIGN/PREVIEW | plan-summary scope changes, activity_history | activity ordering | MEDIUM |
| 10 | PRODUCE (TASK-019) ran before DESIGN/PREVIEW | plan-summary workflow table | activity ordering | MEDIUM |
| 11 | The design security pass found RVW-085 (MEDIUM) and resolved it at the **auto path only**; the standard review re-found the same defect at the manual path as RVW-090 | RVW-085, RVW-090 | review duplication | MEDIUM |
| 12 | `test-strategy.md` stayed `status: draft`; `reqs.md` REQ→TST links empty; design diagram stale | RVW-096, RVW-097, test-strategy frontmatter | artefact drift | MEDIUM |
| 13 | A fixture dated 2099 was labelled "P15 High" — an over-stated confidence tag on a latent time dependency | RVW-101 | confidence tags | LOW |
| 14 | TST-059 declared `e2e` but only manually verified | RVW-107 | evidence calibration | LOW |

### Themes (Consolidated)

| Theme | Effective practices | Friction points | Missing capabilities | Improvement proposal |
|-------|---------------------|-----------------|----------------------|----------------------|
| **1. Claim audit — "verified" labels are not verified** (HIGH) | DEC-010 now adds the sweep; the deterministic TST-coverage check catches declared-but-unwritten tests | Three false claims (REQ-001, DEC-009/DES-005, REQ-005) passed REQS → DESIGN → PRODUCE; only the devil's advocate reframed the *labels* as the defect | No step names the test/evidence behind a `Verified in:` or DEC claim | Adopt DEC-010 as a standing REVIEW step; consider promoting it to a first-class REQS/REVIEW checklist item, not only an agent-added step |
| **2. Activity ordering — the plan order was overridden without a Gate** (MEDIUM) | The user's explicit request was honoured and recorded | TESTS before REQS approval; PRODUCE before DESIGN/PREVIEW — Hard-guardrail preconditions nominally bypassed, recorded as a scope change not a DEC- | A Gate when a Hard-guardrail precondition is skipped | Emit an explicit Gate (or a logged DEC-) when PRODUCE starts without REQS/test-strategy in place, so the deviation is governed rather than silent |
| **3. Branch/state topology and working-tree hygiene** (MEDIUM) | Backup tags before deletion preserved stray work | State files committed on feature branches make non-stacked branching hard and make `git add -A` dangerous | State placement rules; a ban on broad staging in PRODUCE | Keep `.gse/` state commits on integration/main only; forbid `git add -A` in PRODUCE — stage by explicit path |
| **4. Evidence calibration — claims, confidence tags, declared levels** (MEDIUM) | RVW-102/105 corrected wording honestly; the confidence tag was challenged | Claims asserted not measured; a P15 tag miscalibrated; a TST declared `e2e` but manual | A check that every evidence claim names its measurement | Require each REQ Metric/Measurement to name the command/assertion; a claim without one is downgraded (extends DEC-010) |
| **5. Review duplication — design security pass vs standard review** (MEDIUM) | Two passes caught the defect twice, from different angles | The design pass resolved RVW-085 at the auto path only; REVIEW re-found it at the manual path | A checklist to cover *every* write path when resolving a design-security finding | At REVIEW, re-check every resolved design-security finding against all write paths |
| **6. Artefact drift** (MEDIUM) | FIX corrected status, links and the diagram | Draft status, empty REQ→TST links, stale diagram — a recurrence of sprint-1 theme 6a | Save-time frontmatter validation; a pre-DELIVER traceability run | Set status at Gate approval (`review.custom_checks[4]`); run the traceability check before DELIVER |

### Closure Gate Outcome

- **Observations collected:** 14
- **Themes identified:** 6
- **Route chosen:** local export only
- **References:**
  - `methodology-feedback.md`: produced
  - `compound-tickets-draft.yaml`: not produced

**Calibration falsifiability review:** skipped — only sprint 2's `plan-summary.md` carries an `## Outcome Metrics` section (sprint 1 predates it), and the review requires ≥ 2 archives with the section.

**Workflow ledger:** 13 raw observations from 4 axes condensed into 4 summary entries (Step 2.7), so cross-sprint trend analysis survives without unbounded growth.

## Axe 3: Competency Capitalization

_User's learning journey — notes, competency map, next topics._

### Learning Notes Updated / Created

| LRN- | Topic | Source (sprint evidence) | Note file |
|------|-------|--------------------------|-----------|
| LRN-001 (reinforced, not extended) | tests-as-evidence | The acceptance tests found the sprint-1 ranking defect; three false "verified" labels were caught only by the adversarial pass | `docs/learning/tests-as-evidence.md` |

### Competency Map Updates

| Area | Before | After | Evidence |
|------|--------|-------|----------|
| tests-as-evidence | mentioned | practiced | The concept was demonstrated in practice: acceptance tests written from the card's numbers found a real defect, and the sprint's failure mode (a label claiming verification with no test) was named and closed by DEC-010. Residual gap: auditing a label is not yet a habit. |
| recommendation-pipeline | explained | practiced | The pipeline (filter → missing count → rank → cap) now renders on the Planner; the comparator regression and its fix were walked through |
| deployment | not-seen | seen | First contact — the ARM64 nginx image shipped (TASK-008, REQ-103); the build/run/`GET /` = 200 loop was executed |

### Proactive LEARN Proposals

1. **Tests as evidence — the deep session (15 min)** — spot a "verified" label with no test behind it, in the sprint's own artefacts, and rewrite it as a failing test. Grounded in RVW-089/090/104; the preamble will be offered at the next activity start.

## Integration Outcomes

*Populated by `/gse:integrate` (Axe 2 routing) — runs after COMPOUND. Empty until integration runs.*

### Submitted Issues

| Source observation | Target | Issue URL |
|--------------------|--------|-----------|
| — | — | — |

### Deferred

| Source observation | Reason | Re-propose when |
|---------------------|--------|-----------------|
| Theme 1 (claim audit) | Routed as local export only this sprint | If the same defect class recurs at sprint-3 close |

## Summary

### Key Metrics

| Metric | Value |
|--------|-------|
| Items completed | 6 tasks |
| Complexity consumed | 12 / 12 points |
| Review findings resolved | 17 HIGH+MEDIUM (25 LOW deferred to the pool) |
| Learning notes generated | 0 new (LRN-001 reinforced) |
| Health score delta | 7.25 → 6.63 (−0.62) |

### Top 3 Takeaways

1. **A label is a claim to be audited, not a fact.** Three governing "verified"/"one identity" claims were false; the six perspectives found missing tests but trusted the labels — only the adversarial pass reframed the label itself as the defect (DEC-010).
2. **Acceptance tests with realistic cardinality find upstream defects.** A sprint-1 ranking bug shipped green because its tests used 1–2 element arrays; sprint 2's card-numbered tests caught it immediately.
3. **Cheap safety nets pay off.** The `gse-backup/*-deleted` tags turned a delivery-time file loss into a one-command recovery; the same discipline is worth applying to every destructive cleanup.
