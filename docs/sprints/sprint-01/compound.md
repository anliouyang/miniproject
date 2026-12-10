---
gse:
  type: compound
  sprint: 1
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [PLN-001]
---

# Compound — Sprint 1

## Axe 1: Project Capitalization

### What Went Well

- **The test and lint baseline was built before the work that needed it.** TASK-005 landed second, so delivery never blocked on its own `pre_merge_check`. The pre-sprint advice was acted on rather than filed.
- **The second review round paid for itself.** RVW-070 found a test that compared `recommendDinner` to itself; criterion 9 — the requirement the *user* had framed — had zero real coverage. Green at 15:55 was still wrong, and the process found it before `main` did.
- **DEC-003 was re-Gated after its cost was quantified.** The bulk-tagging decision was put back to the user with 125 assignments, +2 points and the loss of two Must tasks on the table, and re-confirmed knowingly. That is the Gate discipline working, not ceremony.

### What Could Be Improved

- **A stale artefact carried an approved sprint.** `test-strategy.md` stayed `status: draft` and claimed 14 TSTs through delivery, while 19 were defined and cited. A document nobody re-reads is a document that lies quietly.
- **A requirement's own status was the defect.** REQ-004 was approved as "verified in sprint 1" with no test reading the data (RVW-030). Approval passed through REQS, DESIGN and PRODUCE unchallenged.
- **The review artefact is not queryable.** Two post-production passes both minted an `RVW-040`, so the dispositions had to cite prose. Numbering must be reserved per pass, not per agent.

### Patterns Discovered

- **Tests read the real seed files, not fixtures.** This is what caught the tag-completeness claim and what TST-018 extends: a test that cannot pass on data the app does not ship is worth more than ten that can.
- **Extraction pinned by a failing-then-passing test written first** (TST-013). The only reason "byte-identical" was provable.
- **Two review passes catch different defect classes.** The first (devil's advocate + code reviewer) found the real bug; the second (architect + test-strategist + security) found the tautologies and the stale contracts. One pass alone would have shipped both.

### Best Practices Confirmed

- Requirements written as Given/When/Then with the card's own numbers, so failures point at a requirement rather than a line.
- Interface contracts documenting the *write-path* warning (`missing` is display text, never keys) before the write path existed — sprint 2 inherits a guard against a specific mistake.

### Learning Notes Generated

**None.** See Axe 3 — a genuine gap is recorded, and a learning session is proposed rather than written.

### Technical Debt

| Debt | Task |
|---|---|
| Lint cannot fail on warnings; `no-console` off across `src/**` contradicts REQ-104 | TASK-015 |
| A selected tag carried by no candidate *widens* the filter (inherited) | TASK-016 |
| 2 critical + 4 high toolchain advisories; 1 moderate in a **shipped** dependency (`i18next`) | TASK-017 |
| Coverage measures two files; `npm test` never runs the threshold | TASK-018 |
| Paragraph-shaped ingredient lines corrupt the demo display | TASK-011 |
| Backup restore accepts wrong types and persists them | TASK-013 |
| Silent store-write failure — REQ-104 is Must and still unbuilt | TASK-014 |
| No accessibility target, recorded as a gap with no decision behind it | TASK-012 |
| **No task**: `jsdom` + `@testing-library/*` installed and unused | — |
| **No task**: three different "missing translation" fallbacks in one module | — |

### Process Deviations

| Expected | Happened | Corrective action |
|---|---|---|
| Six review perspectives before the delivery Gate | Two under deadline; the other three ran only when `/gse:review` was invoked again — **after FIX had already closed the tasks at 16:00** | Sprint 2 must Gate DELIVER on the full perspective set, not on the first round |
| One feature branch forked per task from integration | Four branches **stacked**, TASK-002 committed onto TASK-001's branch and `git branch -f`'d afterwards; the review range was empty until corrected (RVW-031) | Fork from integration before the first commit in sprint 2; DEC-005's own review trigger is close to firing |
| A scoped `no-console` override honouring REQ-104 | The override broke the build (`local-db/client.ts` legitimately warns) and was reverted mid-review, leaving a comment as the only trace | TASK-015 owns it. **The revert was not recorded as a decision** — a silent reversal of a reviewer's recommendation |

## Axe 2: Methodology Capitalization

**8 observations, 6 themes. Route chosen: local export only** — written to
`docs/sprints/sprint-01/methodology-feedback.md`. No tickets proposed, nothing
submitted upstream. The user declined public submission.

| # | Severity | Theme | Observation |
|---|---|---|---|
| 1 | HIGH | Gate volume | Plan approved at 11:35 but requirements only existed at 12:20; **eight Gates preceded the first line of code** for a beginner on a same-day deadline |
| 2 | HIGH | Traceability integrity | A requirement marked "verified" with nothing behind it survived three activities; only the adversarial pass caught it |
| 3 | MEDIUM | State-integrity friction | The same YAML list-append mistake broke `status.yaml` **three times** in one session; each required a repair |
| 4 | MEDIUM | Budget arithmetic | 12–16 points of work against a 10-point budget was known at 10:58; the sprint was still planned at exactly 10/10 and sprint 2 opens at 12/10 |
| 5 | MEDIUM | Review scope vs deadline | 2 of 6 perspectives in round one; 1 HIGH + 5 MEDIUM surfaced only after FIX closed |
| 6 | MEDIUM | Requirements hygiene | 13 analyst corrections and a bulk `draft → approved` flip across ~10 REQs; state notes said "9 REQs" where the artefacts said 10 |
| 7 | MEDIUM | Test artefact drift | `test-strategy.md` stayed `draft` with a stale TST count through delivery |
| 8 | LOW | Ground-truth hygiene | A review subagent left probe files in the working tree it could not delete; they would have failed two of the four checks |

**Correction to observation 3 as reported:** `activity_history` losing collect/assess/plan was **not** an error — `/gse:plan` Step 7 resets the list at sprint promotion by design, and those entries live in `plan.yaml.workflow.completed`. The four YAML breaks were real; the "lost history" reading was not.

**Note on the frozen sprint:** observations 6 and 7 describe defects in sprint-1 artefacts (`reqs.md` status count, `test-strategy.md` draft status). They **cannot be corrected now** — the Sprint Freeze invariant blocks writes into `docs/sprints/sprint-01/`. They are recorded here so sprint 2 starts from the correction: `sprint-02/test-strategy.md` is seeded with the strategy section and must be edited to `draft` on first use, not carried as `seeded`.

**Calibration falsifiability review:** skipped — one sprint delivers one `plan-summary.md`, and the review requires ≥ 2 archives with `## Outcome Metrics`.

**Workflow ledger:** 12 raw observations across 7 axes condensed into 7 per-axis summary entries (Step 2.7), so cross-sprint trend analysis survives without unbounded growth.

## Axe 3: Competency Capitalization

**Concepts met this sprint**

- **Tests as proof** — failing-before/passing-after on the extraction, table-driven cases encoding the card's numbers, and coverage as a claim to be audited rather than quoted.
- **The recommendation engine** — filter → missing count → rank → cap, purity, and why "reads the pantry as it is" is a correctness property and not a nicety.
- **Deployment** — **not met.** No REQ-103 work, no deploy, TASK-008 still open. One of three learning goals got zero contact.

**Evidence of growth**

The elicitation question — *"what would make this feature wrong even if it technically works?"* — produced the source-of-truth constraint that became REQ-002 criterion 9. The user framed the risk before the process could verify it. Then that exact criterion turned out to be the tautologically-tested one (RVW-070).

**Evidence of a gap**

**Two tautological tests reached a green delivery** — one asserting a helper against itself, one comparing a function to itself — and neither the user nor REQS caught them. The user cannot yet read a test and tell whether it *can* fail. `learning_preambles` and `detected_gaps` are both empty despite `contextual_tips: true`, and all eight coach pedagogy checks were silent, so this gap was never offered as a learning session.

**Competency map update**

| Topic | Level | Evidence |
|---|---|---|
| tests-as-evidence | mentioned | Reviewed test output; a tautology passed unrecognised |
| recommendation-pipeline | explained | Followed the design and the ranking rationale |
| deployment | not-seen | No contact this sprint |