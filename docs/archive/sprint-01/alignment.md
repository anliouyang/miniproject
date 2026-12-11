---
gse:
  type: alignment
  sprint: 1
  status: done
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [PLN-001]
---

# Alignment Report — Sprint 1

## Summary

Sprint 1 wrote **10 requirements** (all new — first sprint), **19 defined tests**,
and delivered **4 tasks**. Requirements and tests agree on what they can: four
requirements are verified by tests that exist, six are verified by nothing yet
because their work is sprint 2's.

## Requirements ↔ Tests

| Requirement | Priority | TST defined | Passing | Verified in |
|---|---|---|---|---|
| REQ-001 pantry by name | Must | — | — | sprint 2 (TASK-006) |
| REQ-002 recommend dinner | Must | TST-001…010, 015…017 | ✓ | sprint 1 (logic 5–10), sprint 2 (UI 1–4) |
| REQ-003 near-miss → list | Must | — | — | sprint 2 (TASK-004) |
| REQ-004 complete tags | Must | TST-011, 012, 018 | ✓ | sprint 1 |
| REQ-005 existing screens | Must | — | — | sprint 2 (TASK-006) |
| REQ-006 restaurants hidden | Should | — | — | sprint 2 (TASK-010) |
| REQ-101 coverage ≥ 80% | Must | — | — | sprint 1, measured not asserted |
| REQ-102 four checks | Must | — | — | sprint 1, executed not asserted |
| REQ-103 ARM64 image | Must | — | — | sprint 2 (TASK-008) |
| REQ-104 visible save failure | Must | — | — | sprint 2 (TASK-014) |

## Requirements ↔ Design

Three DES decisions, all honoured by the delivered code: DES-001 extraction
(verbatim, proven identical), DES-002 composed pipeline (`recommendDinner` is the
only composition), DES-003 display-name tie-break (language-aware ordering).
The architect pass confirmed no requirement is addressed by a design decision that
the code then ignored.

## Traceability findings

`project-audit.py --check traceability` → **6 MEDIUM**, no HIGH.

- **No REQ id lost: OK** — the REQ id guard passes; no requirement vanished.
- **4 expected**: REQ-001, REQ-003, REQ-103, REQ-104 are Must requirements whose
  TSTs belong to sprint 2's work. They are not gaps in sprint 1; they are the
  correct state of a project whose second half has not been built.
- **2 genuine**: **REQ-101** (coverage ≥ 80%) and **REQ-102** (four checks green)
  have no TST artefact and never will under the current shape — they are verified by
  *running* something, not by asserting it. Either mint `TST-020`/`TST-021` as policy
  tests that shell out to the four commands, or reclassify both as process
  requirements exempt from TST traceability. **Deferred to sprint 2 planning** —
  recorded here so it is not rediscovered as a surprise at the next audit.
- **Related open finding**: the coverage number REQ-101 relies on is scoped to two
  files (RVW-076 / TASK-018). The requirement is satisfied as literally worded and
  weakly as intended.

## Design overview changes

The six carried sections were updated in place during sprint 1: the Architecture
Overview gained the one-way dependency rule and the two new modules; the Interface
Contracts gained `filterRecipes`, `recommendDinner` and `missingIngredients`; the
Shared State table records that the selected tag set is deliberately **not** shared;
Technology Choices records the dev-only tooling; a **Security Notes** section was
added (RVW-020…024). Data Model is unchanged, deliberately.

## Carried open questions

None pending. OQ-001 (scope of tagging) resolved at PLAN via DEC-003; OQ-002
(ranking tie-break) resolved at REQS. Both resolutions are recorded in
`docs/intent.md`.

## REQ id guard

**No REQ id lost: OK.**