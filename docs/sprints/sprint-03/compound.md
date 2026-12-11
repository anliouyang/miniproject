---
gse:
  type: compound
  sprint: 3
  branch: gse/sprint-03/integration
  status: done
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [PLN-003, REL-003]
    implements: [REQ-002, REQ-005, REQ-007, REQ-101, REQ-102, REQ-104]
---

# Compound — Sprint 3

> "Make the engineering evidence real." Delivered `v0.3.0`: 5/5 tasks, 11/11 points,
> 135 tests, coverage 83.4%, 0 advisories, CI green.

## Axe 1 — Project Capitalization

### What Went Well

- **The self-authored claim was caught by design, not by luck.** The review's devil's
  advocate found two CRITICAL false "verified" labels (REQ-005's TST-056, REQ-101's
  `test:coverage`) that all six standard perspectives had passed over. The three-tier
  test-review layering plus a fresh-context adversary is what made the difference.
- **Triangulation works.** Three findings were each reported independently by 3+
  perspectives (the coverage gate, the tags-query widen, the false labels). A finding
  seen from several angles is almost always real.
- **The filter duplicate is gone for good.** `RecipePicker` had grown its own copy of
  `filterRecipes`; DEC-012 deleted it and the review verified its absence rather than
  trusting the intent.
- **One-funnel validation.** `readBackup` is shared by `inspect` and `restore`, so the
  "nothing changes on a rejected file" property is structural, not incidental.

### What Could Be Improved

- **The sprint's central deliverable was asserted by a text scan of itself.** TST-072
  used `toContain` over the workflow file the same agent had just written — a gate the
  author also blessed (RVW-224). Self-verification needs structural assertions, not
  string matching on one's own output.
- **Coverage was configured, not enforced.** DES-009 claimed the threshold was "part of
  the four checks" before any `test:coverage` script or CI step existed (RVW-191/223).
- **The test strategy declared more than the code delivered.** TST-067…071 were named in
  the strategy and the traceability matrix while no file contained them.
- **Rework was again unplanned.** A 30-finding fix pass consumed the sprint's tail.
- **The sprint's central deliverable was never reviewed.** TASK-018 (the coverage gate) was
  produced *after* REVIEW ran, so it entered no perspective and no devil's advocate, and
  FIX only closes findings on reviewed code — it carried none. The one artefact most in
  need of an adversary is the one that never saw it (coach, session close). Tracked as
  **TASK-028**.

### Patterns Discovered

- **Catalogue-driven constraints** (`tagCategoryIndex`) — a lookup built from the
  authoritative catalogue, with a candidate fallback so an incomplete index can never
  *widen* a result set. Reusable wherever a filter reads two async sources.
- **Validate-before-mutate, in one funnel** — parse and type-check in a single private
  function shared by the preview and the mutation path.
- **Declared types only where evidence exists** — column types derived from the seed
  data and schema defaults, so a validator can never refuse the app's own output.
- **Justified, asserted excludes** — a coverage exclusion list mirrored by a test that
  fails when the set changes without the documentation changing.

### Best Practices Confirmed

- Acceptance-test-first caught the real defect twice (the restore refusal, the filter
  widen) — both tests failed for the right reason before the fix.
- Real seed data as fixtures (`recipe-tags`, `ingredients.measures`) means a claim
  cannot pass on data the app does not ship.
- Explicit-path staging (`git add <paths>`) kept the untracked user artefact
  (`progress-slides.html`) out of every commit across three sprints.

### Learning Notes Generated

- None new this sprint; the `tests-as-evidence` note already covers the "a claim with no
  test is the defect" lesson. Its *recursive* form — "an agent can mislabel its own
  work" — is the new material (see Axe 3).

### Technical Debt

- `src/lib/supabase.ts` + the dependency remain (TASK-010, pool).
- The refusal messages are English-only (TASK-026, pool).
- 16 LOW findings remain open and non-blocking.

## Axe 2 — Methodology Capitalization

Observations collected: **13 raw** entries from the coach ledger (6 axes fired) plus
4 conversation-level observations. Themes: **4**.

### Themes

1. **Self-verification blindness (HIGH).** The agent wrote the code, the test and the
   policy scan, and blessed all three. DEC-010 (sprint 2) asked for a *checklist line*;
   it did not prevent a repeat. Proposal: make DEC-010 a **deterministic gate** — a
   script that fails when a `Verified in:`/`tested_by` label cites a TST with no
   corresponding test in the tree.
2. **Declared vs delivered test artefacts (HIGH).** TST ids appeared in the strategy and
   the traceability matrix before they existed. Proposal: the deterministic
   TST-implementation cross-check should run at **review** entry, not only on `--run`.
3. **Ordering drift, now chronic (MEDIUM).** Out-of-order overrides for the second and
   third consecutive cycle (`tests`, `preview` before `reqs`/`design`), each recorded as a
   `scope_change` rather than as a governed decision. Proposal: when an order override
   repeats, record an explicit DEC once and treat later repetitions as governed.
4. **Calibration (MEDIUM).** Three consecutive sprints delivered exactly 100 % of budget,
   with the rework (this cycle: 30 findings) always unplanned. The sprint-promotion
   advisor predicted this and its "hold a reserve" advice was not applied. Proposal:
   surface the reserve decision as a **Gate at PLAN**, and make the build/check split a
   Gate too (the sustainability advice was offered twice and followed zero times).

### Route

Chosen at the closure Gate: **local export only** → `methodology-feedback.md`.

### Workflow ledger

13 raw observations from 6 axes condensed into 6 summary entries for cross-sprint trend
analysis (`sprint_velocity`, `workflow_health`, `quality_trends`, `engagement_pattern`,
`process_deviation`, `sustainability`).

## Axe 3 — Competency Capitalization

- **`tests-as-evidence`** — practiced → **practiced (deepened)**. The user read 50
  findings, pushed back on a Gate by scoping it, and accepted the deferral of two
  MEDIUMs to a tracked task. New material: *a label is a claim; the claim itself can be
  the defect* — now demonstrated at the agent level, not just the test level.
- **`ci-and-coverage-gates`** — **seen → practiced**. CI, coverage configuration,
  thresholds, SHA pinning and advisory gates were all exercised end to end this cycle.
- **`deployment`** — unchanged (`seen`): no server deploy this cycle.
- **`recommendation-pipeline`** — unchanged (`practiced`).

No proactive LEARN proposal this sprint: the natural next topic (what a *deterministic*
gate looks like versus a checklist line) is captured as methodology feedback rather than
as a user lesson. Offered as a low-pressure option in the summary.

## Integration (Axe routing outcome)

- **Axe 1 — project:** 2 new `review.custom_checks` routed to `.gse/config.yaml` (structure
  over substring when a test asserts an artefact its own activity authored; every declared
  TST must exist before REVIEW). 1 technical-debt task opened: **TASK-027** (the 16 LOW
  findings). Existing pool debt unchanged (TASK-010 Supabase, TASK-026 refusal i18n + chip
  grouping, TASK-024 empty-state polish, TASK-025 deploy hardening).
- **Axe 2 — methodology:** route = **local export only**. No tickets submitted; no
  `.gse/compound-tickets-draft.yaml` produced. Themes recorded as **Deferred** here and in
  `methodology-feedback.md` — not to be re-proposed unless the same theme recurs.
- **Axe 3 — competencies:** competency map updated (`ci-and-coverage-gates` seen →
  practiced; `scoping-choices` added as `seen`). No new learning note.
