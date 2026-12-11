---
gse:
  type: methodology-feedback
  sprint: 1
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [PLN-001]
---

# Methodology Feedback — Sprint 1

**Project:** KitchenMate (React 19 + TypeScript + Vite, local-first SPA)
**Sprint:** 1 of a 2-sprint delivery, one developer, same-day deadline
**Profile:** beginner, terse, abstract-first, collaborative decisions
**Route:** local export (not submitted upstream)

## Summary

Sprint 1 delivered on scope and found its own worst defect — but only after the
activity that should have found it had already closed. The methodology's review
machinery works; its **sequencing** and its **self-reporting** do not. Three of the
six themes below are about artefacts claiming more than they can prove.

## Themes

### 1. Gate volume before the first line of code — HIGH

**Observation.** Eight Gates preceded any production work for a beginner on a
same-day deadline: adopt, mode selection, annotation, plan approval, OQ-001, OQ-002,
elicitation, requirements approval. The plan was approved at 11:35 but the
requirements it depended on did not exist until 12:20; roughly 1h40 of a 4h20 window
went to ceremony.

**Sources.** `plan-summary.md` workflow table; `status.yaml → activity_history`.

**Proposed change.** For a profile with `it_expertise: beginner` and a stated
same-day deadline, collapse plan approval and requirements approval into one Gate
presented together, or allow PLAN to run with the REQs still at `draft` and Gate
them once. The current order asks the user to approve a plan whose requirements are
unknowable at the moment of approval.

### 2. A requirement can be marked "verified" with no evidence — HIGH

**Observation.** REQ-004 was approved with `Verified in: sprint 1 (asserted by the
filter tests of TASK-002)`. No filter test read the tag data at all; every fixture
was a hand-built literal. The claim survived REQS, DESIGN and PRODUCE and was only
challenged by the adversarial pass at REVIEW (RVW-030). The data happened to be
correct, which makes it the more dangerous case: false certainty, not false data.

**Sources.** `review.md` RVW-030; `reqs.md` REQ-004.

**Proposed change.** REQS should refuse to write a `Verified in:` sprint for a
requirement that has no TST- citing it in `test-strategy.md` at that moment. A
forward-looking claim ("will be verified by TST-0NN") is fine; a present-tense
verification claim with no test is not.

### 3. Hand-editing YAML state breaks it repeatedly — MEDIUM

**Observation.** The same list-append mistake broke `status.yaml` **three times in
one session** (activity entries appended after `audit_history:` instead of inside
`activity_history:`), each requiring a manual repair. A fourth break came from an
unquoted apostrophe inside a summary string. The tools exist (`counters.py`,
`dashboard.py`) but no writer exists for `activity_history` or
`workflow_observations`.

**Sources.** Session history; `status.yaml` repairs at 12:0x, 16:0x, 17:0x.

**Proposed change.** Provide a `state.py append-activity` / `append-observation`
writer alongside `counters.py`, or make the orchestrator validate YAML after every
state write and refuse to continue on failure. The failure mode is silent until the
next read, which is the worst possible time.

### 4. Budget arithmetic is discovered after planning, not during — MEDIUM

**Observation.** The coach computed at 10:58 that the card's sprint-1 scope was
12–16 points against a 10-point budget. The sprint was nonetheless planned at
exactly 10/10, and sprint 2 opens at 12/10 — over budget before it starts. The
information was available and did not change the plan.

**Sources.** `status.yaml → workflow_observations`; `plan-summary.md`.

**Proposed change.** Make the PLAN Gate state the *remaining* sprint capacity
including any over-budget risk already identified for the next sprint, so the
consequence of today's cut is visible at the moment of cutting.

### 5. Review perspectives are scoped by deadline, so findings arrive after FIX — MEDIUM

**Observation.** The first review round ran 2 of 6 perspectives "under deadline".
It found 1 HIGH and the real product bug. The remaining 3 perspectives ran only
when the user invoked `/gse:review` again — after FIX had already closed the tasks
at 16:00 — and found 3 more MEDIUM findings plus 2 more tautological tests.

**Sources.** `review.md` first and second rounds.

**Proposed change.** The DELIVER guardrail should verify that the *declared* review
perspectives actually ran, not merely that `review.md` exists. A two-perspective
review recorded as "reviewed" is indistinguishable from a six-perspective one today.

### 6. Artefact drift and working-tree hygiene — MEDIUM (3 observations merged)

**Observations.**
(a) `test-strategy.md` stayed `status: draft` and claimed 14 TSTs through delivery,
while 19 were defined and cited — an approved sprint carried by a draft artefact.
(b) A review subagent created probe files (`__audit.ts`, `__audit2.ts`) in the
working tree and could not delete them; they would have failed typecheck and lint
had they reached the delivery commit.
(c) Two independent review passes both minted `RVW-040`, so the review artefact
could not be cited by id and dispositions had to quote prose.

**Sources.** `test-strategy.md` frontmatter; `review.md` pre-fix state.

**Proposed change.** (a) Set artefact status when the Gate approves it, not when the
file is first written. (b) Give review subagents a scratch directory outside the
project tree. (c) Reserve an RVW id range per review pass before spawning.

## Corrections to my own reporting

Before this export I treated `activity_history` losing its LC01 entries as a
methodology defect. It is not: `/gse:plan` Step 7 resets the list at sprint
promotion by design, and those entries live in `plan.yaml → workflow.completed`. The
three real breakages were mine, not the methodology's.

## What worked, stated so it is not lost among the complaints

- The Sprint Freeze invariant is genuinely useful: it stopped me editing a delivered
  sprint's requirements to match a late discovery, which is exactly the temptation.
- The seeding mechanism (`status: seeded` files for the next sprint) meant sprint 2
  started with its requirements already carried, for zero questions.
- The pre-merge check config caught, one sprint early, that `npm test` and
  `npm run lint` did not exist. That advice was acted on and it prevented a delivery
  block.