---
gse:
  type: methodology-feedback
  sprint: 2
  status: exported
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [PLN-002, RVW-104, DEC-010]
---

# Sprint 2 — Methodology Feedback

<!-- Target: docs/sprints/sprint-02/methodology-feedback.md -->
<!-- Created by /gse:compound Axe 2 (Step 2.4, option 1). -->

**Project:** KitchenMate (React 19 + TypeScript + Vite, local-first SPA)
**Sprint:** 2 of a 2-sprint delivery, one developer
**Profile:** beginner, terse, abstract-first, collaborative decisions
**Route:** local export (not submitted upstream)

## Summary

Sprint 2 delivered 12/12 points and found its own worst defect class — **false claims in governing artefacts** — but, as in sprint 1, only the adversarial pass caught it. Across 14 observations in 6 themes, the headline is that the methodology still has **no step that audits a "verified" label against a covering test** (now DEC-010), and a second-order theme is that state files committed on feature branches make branch topology and staging dangerous. Route chosen: local export only.

## Observations grouped by theme

### Theme 1: Claim audit — "verified" labels are not verified (HIGH)

**Observation:** three governing claims were false, not merely under-tested. REQ-001 was marked "verified in sprint 2" with no test covering the pantry — TST-052/053 were declared and implemented nowhere (RVW-089). DEC-009 / DES-005 asserted "one identity governs the table", but the app's own manual write paths bypass it (`addManual` inserts a row with no `item_key`; `rename` mutates `name_en` without re-deriving it), so a manual row plus an add-missing press creates the duplicate REQ-003 forbids (RVW-090). REQ-005 was "verified" while criterion 3 (TST-056) was unimplemented (RVW-093). The six perspectives caught the missing tests but trusted the labels; only the devil's advocate reframed the labels themselves as the defect (RVW-104).

**Source:** RVW-089, RVW-090, RVW-093, RVW-104; DEC-010.

**Proposed improvement:** adopt DEC-010 as a standing REVIEW step — *for every `Verified in:` label and every DEC/DES claim, name the test or evidence that makes it true; if none exists, downgrade the label* — and consider promoting it from an agent-added step to a first-class checklist item shared by REQS and REVIEW. A forward-looking claim ("will be verified by TST-0NN") is fine; a present-tense verification claim with no test is not. (Sprint 1 raised the same defect class as REQ-004/RVW-030; this is its second occurrence — the recurrence is the signal.)

---

### Theme 2: Activity ordering — the plan order was overridden without a Gate (MEDIUM)

**Observation:** `/gse:tests --strategy` ran before REQS was persisted and approved, and before DESIGN/PREVIEW; PRODUCE (TASK-019) then ran before DESIGN/PREVIEW. The canonical order is REQS → DESIGN → PREVIEW → TESTS → PRODUCE, and the Hard guardrails "no PRODUCE without REQS" and "no PRODUCE without test strategy" exist precisely to prevent this. The overrides were the user's explicit choice and were recorded — but only as `plan.yaml` coherence scope-changes, not as a DEC- naming the guardrail.

**Source:** `plan-summary.md` → Scope Changes; `status.yaml` → activity_history (`tests --strategy`, `produce`); `plan.yaml` → coherence.scope_changes.

**Proposed improvement:** when PRODUCE starts without an approved REQS / test strategy in place, emit an explicit Gate (or at minimum a logged DEC- naming the guardrail) rather than silently recording a scope change. The deviation should be governed and visible, not just noted after the fact.

---

### Theme 3: Branch/state topology and working-tree hygiene (MEDIUM)

**Observation:** two linked problems. (a) Sprint-1 feature branches were **stacked**, not forked from integration (DEC-005) — this sprint's branches forked correctly, but the underlying cause remains: `.gse/` state files are committed on the feature branch, so each branch carries state commits and a clean independent fork is awkward. (b) `git add -A` swept an untracked user file (`progress-slides.html`) into the TASK-014 closure commit `af2aff2`; it was untracked later (`462a0af`), and its delivery-time loss was recovered only because a `gse-backup/sprint-02-*-deleted` tag existed. The methodology's own state files sitting in the same working tree as user artefacts make broad staging dangerous.

**Source:** DEC-005; commits `af2aff2`, `462a0af`; backup tags `gse-backup/sprint-02-*-deleted`; `review.custom_checks[1]`.

**Proposed improvement:** (a) keep `.gse/` state commits on the integration branch (or main), not on feature branches, so feature branches carry only product changes and can be forked independently; (b) forbid `git add -A` / `git add .` in PRODUCE — stage by explicit path, and require the activity to list the paths it stages.

---

### Theme 4: Evidence calibration — claims, confidence tags, declared levels (MEDIUM)

**Observation:** several evidence claims were asserted rather than measured. REQ-103's "no secret in the image" was shape-matched (Supabase host, `VITE_SUPABASE*`, JWT-shaped tokens) because the literal `.env.local` values were blocked from the harness — the claim as worded is asserted, not verified (RVW-102). REQ-102's "no new `any`" is a counted metric that no campaign ever counted (RVW-103). A fixture dated 2099 carried a "P15 High" confidence tag it did not deserve (RVW-101). TST-059 was declared `e2e` but only manually verified (RVW-107).

**Source:** RVW-101, RVW-102, RVW-103, RVW-107.

**Proposed improvement:** require every REQ's `Metric`/`Measurement` (and every evidence claim) to name the command or assertion that produces it; a claim whose measurement is missing is downgraded to "asserted, not measured". Extends DEC-010 from *labels* to *evidence wording*. Confidence tags should be assigned by the same rule.

---

### Theme 5: Review duplication — design security pass vs standard review (MEDIUM)

**Observation:** the DESIGN security pass found RVW-085 (MEDIUM) — the shopping list carried two identities and stored no key — and resolved it by adding `shopping_list_items.item_key`, a unique index and a backfill migration. But the resolution covered only the auto-regeneration path; the standard REVIEW then re-found the same defect at the manual write paths as RVW-090. Two passes caught it twice from different angles (useful), but the second occurrence was avoidable.

**Source:** `design.md` → Security Notes (RVW-085); RVW-090.

**Proposed improvement:** when a design-layer security finding is marked resolved, the resolution should state *every* write path it covers; at REVIEW, re-check each resolved design-security finding against all write paths, not only the one the fix named.

---

### Theme 6: Artefact drift (MEDIUM)

**Observation:** `test-strategy.md` stayed `status: draft` through delivery (a recurrence of sprint-1 theme 6a); `reqs.md` carried no REQ→TST links despite TST-045…060 existing, and named `tested_by (TASK-006)` — a task id where a TST id belongs (RVW-096); the design component diagram still showed only the sprint-1 modules (RVW-097). All were corrected in FIX, but each was a hand-maintained artefact drifting from the state it describes.

**Source:** RVW-096, RVW-097; `test-strategy.md` frontmatter; sprint-1 methodology-feedback theme 6a.

**Proposed improvement:** set an artefact's status when the Gate approves it, not when the file is first written (`review.custom_checks[4]` already encodes this); and run the deterministic traceability check *before* DELIVER so an empty REQ→TST column blocks delivery rather than being found at review.

---

## Totals

- **Observations collected:** 14
- **Themes produced:** 6
- **Severity split:** 2 HIGH / 10 MEDIUM / 2 LOW
- **Route chosen:** local export only
- **Tickets proposed to upstream** (if applicable): none

## Next steps

- No upstream submission this sprint (route = local export only).
- Re-run `/gse:compound Axe 2` after sprint 3 to check whether Theme 1 (claim audit) and Theme 3 (state-on-feature-branch) recur — both are second-occurrence signals already.
