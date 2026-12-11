---
gse:
  type: review
  sprint: 3
  branch: gse/sprint-03/integration
  status: draft
  opened_by: preview-ux-pass
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [preview.md]
    implements: [REQ-002, REQ-104]
---

# Review — Sprint 3

> Opened early by the PREVIEW UX heuristic pass (Step 2.5). The full multi-perspective REVIEW
> runs later in the sprint; this file currently holds the `[UX-HEURISTIC]` findings and will be
> appended to, not replaced.
>
> RVW ids continue from sprint 2 (highest existing id: RVW-131) — these start at RVW-132.

## UX Heuristic Pass — `[UX-HEURISTIC]`

Perspective: `ux-advocate`. Applied to `docs/sprints/sprint-03/preview.md` (TASK-013, TASK-016).
Checklist: Nielsen's 10 heuristics + WCAG 2.1 AA + cognitive load.

| RVW | Severity | Surface | Summary | Status |
|---|---|---|---|---|
| RVW-132 | HIGH | TASK-013 message | Rejection copy leaked an internal table name + developer term *type* | **resolved in preview** |
| RVW-133 | HIGH | TASK-013 error node | No `role="alert"` / `aria-live`; the refusal is silent to screen readers | **resolved in preview** |
| RVW-134 | MEDIUM | TASK-016 empty state | One string (`recipes.empty`) now carries three meanings (empty library / no search hit / no tag match) | deferred → TASK-024 |
| RVW-135 | MEDIUM | TASK-016 empty state | No single-action escape ("Clear filters" wired to the existing `onClear`) | deferred → TASK-024 |
| RVW-136 | MEDIUM | TASK-016 empty state | Recipes empty state is not a live region; the Planner's is → inconsistent AT behaviour | folded into TASK-016 |
| RVW-137 | LOW | TASK-013 message | No recovery hint (Nielsen #9) | noted in preview |
| RVW-138 | LOW | TASK-013 contrast | Unverified AA contrast of `text-destructive` on the translucent dialog surface | noted in preview |
| RVW-139 | LOW | TASK-013 layout | Keep the error adjacent to the Save/Choose row | noted in preview |

### RVW-132 [HIGH] — the rejected-restore message is developer jargon
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: preview §TASK-013 message → future `backup.*` string
- Detail: `"That file is damaged — a value in "recipes" has the wrong type."` exposes an internal table name and the developer term *type* to a beginner cook audience. The reassurance clause ("Nothing has been changed") is right; the diagnosis is unreadable.
- User impact: the message **is** the deliverable (TASK-013 ⇒ REQ-104); shipping it makes the fix "visible but meaningless".
- Resolution: reworded in `preview.md` to *"This file can't be used — one of its recipes isn't in the right format. Nothing has been changed."*

### RVW-133 [HIGH] — the restore-rejection error is not announced to assistive technology
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: `BackupDialog.tsx` line 165 (`<p className="text-sm text-destructive">`)
- Detail: no `role="alert"` / `aria-live`, unlike `StorageErrorBanner` and `DinnerTonight` which already use `role="alert"` / `role="status"`.
- User impact: a screen-reader user chooses a damaged file and receives no feedback — they cannot tell whether the restore happened.
- Resolution: TASK-013 now specifies `role="alert"` on the error node with focus moved to it on a failed pick (recorded in `preview.md` §TASK-013 and §UX Notes).

### RVW-134 [MEDIUM] — one empty-state string carries three meanings
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: `RecipesPage.tsx` line 198 (`recipes.empty`)
- Detail: filter-phrased ("No recipes match these filters") but the same node shows for (a) an empty library, (b) a search with no hits, (c) a tag filter with no match — and the preview widens (c) to every combination.
- User impact: a first-time cook with no recipes is told to remove a filter they never set.
- Suggestion: branch the copy — library-empty ("No recipes yet — add your first one") vs no-match (keep current).

### RVW-135 [MEDIUM] — the empty state offers no single-action escape
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: Recipes empty state + the `FilterBar`'s existing `onClear` prop (`RecipesPage.tsx` line 175, `DinnerTonight.tsx` line 117)
- Suggestion: add a "Clear filters" button in the empty state wired to `onClear` (Nielsen #3, #6).

### RVW-136 [MEDIUM] — the Recipes empty state is not a live region; the Planner's is
- perspective: ux-advocate · [UX-HEURISTIC]
- Location: `RecipesPage.tsx` line 199 (bare `<p>`) vs `DinnerTonight.tsx` line 138 (`role="status"`)
- Suggestion: `role="status"` on the Recipes empty state.

## Clean / good heuristic calls (no action)

- TASK-013's core interaction is right: blocking before the write removes both the white screen and the unrecoverable persisted state — textbook error prevention, destructive confirmation preserved.
- TASK-016's core change is right: catalogue-derived FilterBar groups (stable categories) and "narrow only, never wider" remove exactly the confusion the defect caused.
- Empty-state copy on the two screens genuinely agrees (verified in `en` / `zh` / `it`).

## Requirements Quality Pass — `[REQ-QUALITY]`

Perspective: `requirements-analyst`. Applied to `docs/sprints/sprint-03/reqs.md`.
IDs continue from the UX pass (RVW-140 onward).

| RVW | Severity | Summary | Status |
|---|---|---|---|
| RVW-140 | HIGH | REQ-007's tests (TST-062–064) declared against REQ-104; REQ-007 absent from test-strategy `implements` | **resolved** — TST-062–064 retargeted to REQ-007; REQ-007 added to test-strategy `implements`; recorded as standing beside REQ-104 |
| RVW-141 | MEDIUM | REQ-002 criterion 11 ambiguous against OR-within-category | **resolved** — scoped to "the only selection in its category" |
| RVW-142 | MEDIUM | REQ-101's excludes unspecified → widened gate not fully verifiable | **resolved** — excludes limited to type-only/generated files, named and justified; TST-071 asserts the exclude set |
| RVW-143 | MEDIUM | REQ-007 did not encode RVW-132/133 (plain language + announcement) | **resolved** — criterion 1 tightened, criterion 4 added, TST-062 extended |
| RVW-144 | LOW | `Verified in:` bodies not updated for the sprint-3 changes | **resolved** — REQ-002 / REQ-005 bodies updated |
| RVW-145 | LOW | REQ-005 amendment rationale misstated (extension presented as reword) | **resolved** — reworded; plan risk + test-strategy aligned |
| RVW-146 | LOW | TST-065 named criteria 2, 10 instead of the sprint-3 criterion 11 | **resolved** — TST-065 → criteria 10, 11 |
| RVW-147 | LOW | Quality matrix: advisory gate missing from Security; REQ-101 mis-slotted in Reliability | **resolved** — REQ-102 added to Security; REQ-101 dropped from Reliability |
| RVW-148 | LOW | REQ-007 touches `local-db`, outside INT-001's stated boundary | **resolved** — boundary note added to REQ-007 (targeted defect fix, not a rewrite) |

**Clean:** REQ-102 is fully testable and consistent with PLN-003 / INT-001; REQ-007 is otherwise complete; the REQ-002/REQ-005 changes converge coherently on "empty, never wider".

## Design Security Pass — `[DESIGN-SECURITY]`

Perspective: `security-auditor`. Applied to DEC-012/013/014 and DES-007/008/009/010.
IDs continue from the requirements pass (RVW-150 onward).

| RVW | Severity | Summary | Status |
|---|---|---|---|
| RVW-150 | MEDIUM | Restore "type validation" was a projection, not a check; raw `JSON.parse` text could reach the user | **resolved in design** — DES-008 defines `columnTypes` + `validateRow`, wraps `JSON.parse` |
| RVW-151 | MEDIUM | Dead `supabase.ts` + `@supabase/supabase-js` (reads `VITE_SUPABASE_*`, inlined into the bundle); REQ-006 criterion 2 violated | **deferred → TASK-010** (pool); audit gate provisional until it lands |
| RVW-152 | MEDIUM | CI gate audited shipped deps only; Actions pinning + token scope unstated | **resolved in design** — DES-010: both audit levels, SHA-pinned actions, `contents: read`, `npm ci` |
| RVW-153 | LOW | Restore has no size bound; quota-exceeded restore silently lost on reload | **partial** — size cap folded into DES-008; quota check → **TASK-025** |
| RVW-154 | LOW | Static container ships no security headers / CSP | **deferred → TASK-025** (defense-in-depth) |

**No HIGH findings.** Clean areas: no SQL / shell / hand-rolled crypto; no tracked secrets; no `dangerouslySetInnerHTML`; auth not applicable (INT-001); DEC-012 / DES-007 crosses no trust boundary.
