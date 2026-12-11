---
gse:
  type: alignment
  sprint: 3
  status: done
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [PLN-003]
    decided_by: []
---

# Alignment Report — Sprint 3

> Written by `/gse:compound` Step 4.5 — Sprint Consolidation (Full mode), after the
> next sprint's starting files were seeded in `docs/sprints/sprint-04/`. It checks that
> requirements and tests still agree across the whole project (all sprints, archive included).
> Read by the next `/gse:plan` Step 0.7 as an Inform display (no question asked).

## Summary

| Measure | Count |
|---------|-------|
| REQs active (end of sprint) | 11 |
| REQs added this sprint | 1 (REQ-007 — restore safety) |
| REQs changed this sprint | 4 (REQ-002, REQ-005, REQ-101, REQ-102) |
| REQs retired this sprint | 0 |
| TSTs added this sprint | 12 (TST-062…073) |

_Feature slugs:_ no new slug was needed — REQ-007 uses the existing `reliability` slug.

REQs **changed** (4): REQ-002 (criterion 11 — a tag no candidate carries yields empty),
REQ-005 (criterion 3 extended with the no-match case), REQ-101 (coverage scope widened to
`src/lib/**/*.ts`, threshold enforced), REQ-102 (CI delivered; advisory gate added).
Unchanged (7): REQ-001, 003, 004, 006, 103, 104 — and REQ-006 remains deferred.

## Requirements ↔ Tests

_Findings of the `traceability` check (`project-audit.py --check traceability`), run 2026-12-11._

| Severity | Finding | IDs |
|----------|---------|-----|
| — | **No problem found** | — |

**Notable improvement:** the MEDIUM finding carried since sprint 1 — *"Must REQ without
TST: REQ-101 (verified by running the coverage report, not by a test artefact)"* — is
**resolved**. TASK-018 minted TST-071 (a policy test reading the resolved coverage config)
and TST-067…070, so REQ-101 is now validated by test artefacts rather than by an
unrepeatable manual run. This closes `AUD-001`.

## Design overview changes

_Changes this sprint to the carried-over overview sections of design.md, one line each._

- **Architecture Overview** — added the sprint-3 shape: catalogue-driven filter, the
  restore validation boundary, the toolchain majors, the CI workflow.
- **Component Diagram** — `filterRecipes` takes a tag-catalogue index (3 args);
  `RecipePicker`'s private duplicate is deleted; `Schema.types` + `validateRow` added.
- **Interface Contracts** — `filterRecipes` contract updated (catalogue index, off-catalogue
  invariant); a new backup-surface contract (`inspect` / `restore` / `rescue`); `RecommendInput`
  gained `tags`.
- **Data Model** — no schema change; `TableDef.types` added (declared column types, used by
  `validateRow`, not by the store).
- **Shared State** — unchanged (the selected tag set remains deliberately unshared).
- **Technology Choices** — vitest 3 → 5, i18next 23 → 27; no new runtime dependency.

## Carried open questions

_Pending `status: pending` questions carried into `sprint-04/reqs.md` / `design.md`._

| OQ ID | Question | From file |
|-------|----------|-----------|
| — | none pending | — |

OQ-001 (scope of tagging) resolved at PLAN and OQ-002 (ranking tie-break) at REQS, both in
sprint 1, recorded in `docs/intent.md`.

## REQ id guard

No REQ id lost: **OK**
