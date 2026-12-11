---
gse:
  id: TCP-004
  type: test-campaign
  title: "TASK-004 — idempotent add-missing to the shopping list"
  sprint: 2
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-004]
    implements: [REQ-003]
    decided_by: [DES-005, DEC-009]
---

# Test Campaign — TCP-004

**Scope:** TASK-004 (code) — the add-missing action, the stored shopping-list identity, and the alignment of the existing auto-regeneration onto it.

## Result — 52 passed (52)

`cd 'Home&Food' && npm run typecheck && npm test && npm run lint && npm run build` → all four pass. 52 tests / 10 files; the pre-existing 44 stay green; +8 new. Lint 0 errors (1 pre-existing warning); build clean.

- **TST-049** — adding a recipe's missing ingredients creates exactly one row (REQ-003 criterion 1).
- **TST-050** — adding the same recipe again does not duplicate (criterion 2).
- **TST-051** — a checked row survives a reload (criterion 3).
- **Criterion 9** — the action leaves the pantry and the ranking unchanged (REQ-002 criterion 9).
- **Migration** — backfills `item_key`, folds collisions keeping the earliest row and preserving a `checked` state; idempotent (3 tests).
- **Screen wiring** — the per-row "add missing" button invalidates only the shopping-list query (1 test).

## The design's identity is now real

The stored `shopping_list_items.item_key` column + unique index `idx_shopping_list_items_item_key` exist, and the existing auto-regeneration was **moved off `ingredientKey(name_en, unit)` onto `item_key`** — so **one identity governs the table** (resolves the MEDIUM security finding RVW-085). Regeneration reads all rows for identity but only manages `auto` rows, so it never deletes or duplicates a user-added line.

## Commits

- `a664615` — acceptance tests (TST-049…051 + criterion 9), committed failing first (ATDD).
- `7045003` — the schema column + index + migration, the auto-path move, and the upsert action.

## Inform-tier decisions (see closure)

## Inform-tier Decisions (accepted as-is)

1. Hand-edited the generated `src/types/database.ts` to add `item_key` (the app compiles against those types); left the historical `backup/schema.sql` alone — `schema.ts` is the local store's authority.
2. Moved `shopping_dismissals.item_key` onto `pantryKey(name_en)` too, so dismissals stay consistent with the name-keyed desired set (old-format dismissal records are cleared on the next regeneration).
3. Regeneration reads all rows for identity but only manages `source: "auto"` rows; the action writes `source: "manual"`, so regeneration never deletes or duplicates a user-added line.
4. Mixed-unit quantities: same base unit sums; different non-null units keep the first line's measure (one row, no false total).
5. The upsert omits `checked` — the mechanism by which a ticked row survives a re-add (an existing auto row is promoted to manual; harmless).
6. `ingredientKey(name_en, unit)` remains exported but no longer governs the shopping list.
