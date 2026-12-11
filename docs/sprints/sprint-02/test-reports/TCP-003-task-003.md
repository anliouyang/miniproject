---
gse:
  id: TCP-003
  type: test-campaign
  title: "TASK-003 — « Dinner tonight » section"
  sprint: 2
  status: done
  created: "2026-12-10"
  author: agent
  traces:
    derives_from: [TASK-003]
    implements: [REQ-002]
    decided_by: [DES-004, DEC-009]
---

# Test Campaign — TCP-003

**Scope:** TASK-003 (code) — the « Dinner tonight » section at the top of the Planner, plus a fix to the ranking engine it exposed.

## Result — 44 passed (44)

`cd 'Home&Food' && npm run typecheck && npm test && npm run lint && npm run build` → all four pass. 44 tests (7 files); lint 0 errors (1 pre-existing warning); build clean.

- **TST-045–048** — the section renders the card's ranking, the filter change + empty state, « can cook now », and the 10-cap (REQ-002 criteria 1–4), plus a criterion-7 independence check.
- The section reuses `recommendDinner` + `FilterBar` (DES-004); its tag selection is its own; it reads the pantry at render time (criterion 8).

## Defect found and fixed — the sprint-1 ranking engine was broken

`recommendDinner` returned an **unsorted** list. Root cause: a sprint-1 fix (RVW-046) dropped the parentheses around the comparator's id tie-break; because `?:` binds looser than `||`, the whole `||`-chain became the ternary's condition, so the comparator returned `-1` for every pair whose missing-count differed and `Array.prototype.sort` left the list unsorted. Sprint-1's tests used 1–2 element arrays and passed by luck.

Fixed in `d41fa3a` (Root cause + Evidence in the commit body), with a **multi-element regression test** (TST-010) added so the inconsistency cannot hide again. This is the same defect class the sprint-1 learning note named — *a green suite that could not fail*.

## Commits

- `75bff52` — acceptance tests (TST-045…048), committed failing first (ATDD).
- `d41fa3a` — the comparator fix + regression test.
- `9d41c91` — the « Dinner tonight » section + Planner wiring + i18n.

## Follow-up

- **TST-056** (recipes-screen baseline, REQ-005 criterion 3) remains declared-but-unimplemented — flagged for REVIEW (`[TST-COVERAGE]`, MEDIUM).
- The engine defect is a **finding for REVIEW**: delivered sprint-1 code was wrong in a way its tests could not detect.

## Inform-tier Decisions (accepted as-is)

1. Section placed as a child of `PlannerPage`, between the header and the week grid.
2. Component named `DinnerTonight`, in `src/components/planner/` (mirrors `SlotEditor` / `CookedDialog`).
3. New top-level i18n namespace `dinner`; the missing-count line uses an explicit `{n, items}` form rather than i18next's plural-key lookup.
4. A `data-recipe-name` attribute as the integration-test hook, so assertions do not depend on CSS classes.
5. Empty state rendered as `<p role="status">` (announced, not only visual).
