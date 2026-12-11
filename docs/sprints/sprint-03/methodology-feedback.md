---
gse:
  type: methodology-feedback
  sprint: 3
  status: done
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [PLN-003, RVW-180, RVW-191, RVW-200, RVW-201, RVW-220, RVW-221, RVW-224]
    decided_by: []
---

# Methodology Feedback — Sprint 3

> Local export (Axe 2 route: export only). Shareable through any channel. Observations are
> grouped by theme; each cites at least one concrete example.

## Summary

Sprint 3's methodology worked where it forced a *fresh reader* (six perspectives + one
devil's advocate) and failed where the same agent both produced and blessed an artefact.
Two CRITICAL findings were **the agent's own false claims about its own tests** — a third
consecutive appearance of the same class. Two further themes are chronic: ordering drift
and a calibration constant that three sprints of data now contradict.

## Theme 1 — Self-verification blindness (HIGH)

**Observation.** The agent wrote the implementation, the acceptance test *and* the policy
scan that blessed both, then marked its own work verified.

**Evidence.**
- REQ-005 criterion 3 was labelled *"re-verified (TST-056)"* while `RecipesPage.test.tsx`
  was unchanged (RVW-200/222 — CRITICAL).
- REQ-101 was labelled *"enforced by `npm run test:coverage`"* while no such script and no
  CI step existed (RVW-180/191/223 — CRITICAL).
- TST-072 asserted the CI workflow by `toContain` over the file the agent had just written
  (RVW-224).
- The six standard perspectives all passed these; only the fresh-context adversary caught
  them.

**Proposed improvement.** Promote DEC-010 from a *review checklist line* to a
**deterministic gate**: a script that fails when a `Verified in:` / `tested_by` label names
a TST with no matching implementation in the tree. Checklist items do not survive an agent
that is marking its own homework.

## Theme 2 — Declared vs delivered test artefacts (HIGH)

**Observation.** Test ids appeared in the strategy and in the traceability matrix before
any file contained them, so the matrix asserted coverage that did not exist.

**Evidence.** TST-067…071 were declared in `test-strategy.md` and cited by REQ-101's
traceability row while TASK-018 (the task that implements them) was still `planned`
(RVW-202/203). The deterministic TST-implementation cross-check exists but runs only on
`--run`/`--evidence`.

**Proposed improvement.** Run the deterministic cross-check at **review entry** (and at
DELIVER), not only during a test run — a declared-but-unimplemented TST should be visible
the moment a reviewer opens the sprint.

## Theme 3 — Ordering drift, now chronic (MEDIUM)

**Observation.** Two or three activities ran out of the documented order for the second
and third consecutive cycles, each recorded as a `scope_change` rather than as a governed
decision.

**Evidence.** Sprint 2: `tests` before REQS approval, `produce` before DESIGN. Sprint 3:
`tests`, then `preview`, both before REQS/DESIGN (`plan.yaml → coherence.scope_changes`).
The coach's remedy ("record an explicit DEC when a different order is wanted") was raised
at sprint-2 close and again at sprint-3 promotion, and was not applied either time.

**Proposed improvement.** When an order override **repeats**, prompt once for an explicit
DEC and treat later occurrences as governed — re-observing the same drift every sprint
produces noise, not a decision.

## Theme 4 — Calibration contradicted by three sprints of data (MEDIUM)

**Observation.** Three consecutive deliveries ended at exactly 100 % of the sprint budget,
with the rework always unplanned.

**Evidence** (`plan-summary.md → Outcome Metrics`):
- Sprint 1: 10/10 planned→delivered. Sprint 2: 12/12 (cap raised mid-plan). Sprint 3:
  11/11 — plus a **30-finding** fix pass that consumed the tail.
- The sprint-promotion advisor predicted exactly this at sprint 3 and recommended holding
  a reserve; DEC-011 adopted it; the reserve was never used and the cap still filled.
- The build/check-split advice was offered at sprint 3 start and at its close — followed
  zero times.

**Proposed improvement.** Make both a **Gate at PLAN** rather than an advisory: (a) an
explicit "reserve N points for rework" decision, (b) an explicit "which sitting does
review/fix" decision. An advisory that is ignored twice is a prompt that should be a Gate.
