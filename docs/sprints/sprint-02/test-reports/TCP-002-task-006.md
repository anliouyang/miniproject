---
gse:
  id: TCP-002
  type: test-campaign
  title: "TASK-006 — regression baseline for the planner and shopping list"
  sprint: 2
  status: done
  created: "2026-12-10"
  author: agent
  traces:
    derives_from: [TASK-006]
    implements: [REQ-001, REQ-005]
---

# Test Campaign — TCP-002

**Scope:** TASK-006 (test) — a baseline pinning planner and shopping-list behaviour before the recommendation work touches their shared filter/storage code.

## Result — 38 passed (38)

`cd 'Home&Food' && npm test` → 38 tests pass (the existing 36 + 2 new). Typecheck clean; lint 0 errors (1 pre-existing warning).

- **TST-054** — the planner keeps a week of slots and the recipes in them (REQ-005 criterion 1)
- **TST-055** — the shopping list keeps its rows and their checked state (REQ-005 criterion 2, REQ-001)

Both pass on the current code (baseline confirmed). The tests drive the real hooks (`usePlanner`, `useShoppingList`) and the shared `regenerateShoppingList` against the real local-db store — not a reimplementation. Fixtures are synthetic and deterministic (no network, clock or randomness).

## Coverage note — a declared test still unimplemented

- **TST-056** — "the recipes screen lists the same recipes as before" (REQ-005 criterion 3) is declared in the strategy but not covered here; TASK-006's acceptance names only the planner and the shopping list. Flagged for REVIEW as a `[TST-COVERAGE]` gap (MEDIUM, non-blocking) — candidate for TASK-003 or a REVIEW follow-up.

## Inform-tier Decisions (accepted as-is)

1. Tested through the app's real data hooks (`usePlanner`, `useShoppingList`) and the shared `regenerateShoppingList` against the real store, rather than rendering the full pages — deterministic and minimal, still pins the real behaviour.
2. Carried `/** @vitest-environment jsdom */` on this file (the project default is `node`; the store needs a DOM).
3. Used synthetic fixtures (fixed week, fixed ids) instead of the seed plan data; one fixture is dated 2099 so `regenerateShoppingList` treats it as ahead of the run clock. **Temporal-validity note (P15 High):** revisit with a relative date if the suite ever runs past 2099.
