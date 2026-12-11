---
gse:
  id: TCP-009
  type: test-campaign
  title: "TASK-016 — the filter narrows from the tag catalogue"
  sprint: 3
  branch: gse/sprint-03/feat/filter-tag-no-candidate
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-016]
    implements: [REQ-002, REQ-005, DES-007]
---

# TCP-009 — TASK-016 filter correctness

**Command:** `npm run typecheck && npm test && npm run lint && npm run build` (from `Home&Food/`)
**Result:** pass

| Check | Result |
|---|---|
| typecheck | pass |
| test | 83/83 pass (21 files) — 4 new: TST-065 ×2, TST-066, empty selection |
| lint | pass — 0 errors, 1 pre-existing warning |
| build | pass |

**Acceptance evidence (REQ-002 criterion 11)**
- **TST-065** — a selected tag no candidate carries returns an **empty** list. Failing before the fix: the result came back *wider* than asked.
- **TST-065 (OR)** — a second selected tag in the same category that a candidate does carry keeps the list alive.
- **TST-066** — the constraint groups come from the catalogue, so cross-category AND holds even when a candidate lacks the tag.

**What changed**
- `recipe-filter.ts` — `filterRecipes(recipes, selected, index)` builds its per-category groups from a **tag-catalogue index** (`tagCategoryIndex(tags)`), not from the candidates. Every selected tag now contributes a constraint.
- `FilterBar.tsx` — the options come from the catalogue (`tags` prop), so a tag stays selectable and its category stays visible even when no candidate carries it.
- `RecipesPage.tsx` — supplies the catalogue; the empty state is now `role="status"` (RVW-136).
- `recommendation.ts` — `RecommendInput` gains `tags`; `recommendDinner` passes the catalogue to the filter.
- `DinnerTonight.tsx` — supplies the catalogue.
- `RecipePicker.tsx` — the **private duplicate filter is deleted**; it uses the shared `filterRecipes` + catalogue (DES-001/DEC-012).

**Test updates** — the signature change required index arguments in `recipe-filter.test.ts`, `recipe-tags.test.ts`, and `tags` in the `recommendDinner` calls of `recipe-tags.test.ts`, `recommendation.test.ts`, `shopping-list-action.test.ts`; `recommendation.test.ts`'s `keyof RecommendInput` assertion now names `tags`.

**Note** — with the filter now catalogue-driven, `RecipesPage` and « Dinner tonight » can never show a wider list than selected; TST-046 (the existing integration test) still passes unchanged.
