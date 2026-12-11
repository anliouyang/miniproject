---
gse:
  type: preview
  sprint: 3
  branch: gse/sprint-03/integration
  preview_variant: static
  status: approved
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    derives_from: [TASK-013, TASK-016]
    implements: [REQ-104, REQ-002]
---

# Preview — Sprint 3

> **Scope.** Only 2 of the 5 tasks have a user-visible surface: TASK-013 (a rejected restore
> must show a message) and TASK-016 (a filter that matches nothing must show the empty state,
> not a wider list). TASK-017 / TASK-007 / TASK-018 are toolchain, CI and coverage-gate work
> with no exposed surface — nothing to preview.
>
> **Variant: static.** The app already exists; there is no scaffold to generate and both
> targets are edits inside existing files. Wireframes + walkthroughs below.

## Feature — TASK-013: a rejected restore is visible and changes nothing

**Where:** `BackupDialog` (Save / Choose a file → Replace) + `lib/local-db` `restore()` / `rescue()`.

**Today (the defect):**
1. Open Back up → **Choose a file** → pick a backup whose sections are arrays but whose
   *rows* carry the wrong types (e.g. a recipe's name is an object, not text).
2. The "what this file holds" card appears with counts — the pick step only counts rows,
   it does not check their types.
3. **Replace** → `restore()` accepts the file (its *shape* is right), writes it, and reloads.
4. The app renders the bad data and throws — **white screen**. Because the bad file was
   written first, *reloading does not recover*: the user is stuck with a broken app.

**After (the fix):** validate the rows *before* anything is written; refuse a damaged file
with a plain message; leave the store untouched.

```
 ┌───────────────────────────────────────────────┐
 │  Back up your kitchen                      ✕  │
 │  Save or restore everything this app knows,   │
 │  as one file.                                  │
 │                                                │
 │  IN THIS BROWSER                               │
 │  53 recipes · 4 planned · 6 pantry · 3 to buy  │
 │                                                │
 │  [ ⤓ Save ]   [ ⤒ Choose a file ]              │
 │                                                │
 │  ✖ This file can't be used — one of its        │  ← NEW: shown right after
 │    recipes isn't in the right format.          │    the file is chosen, in
 │    Nothing has been changed.                   │    the dialog, persistent,
 │                                                │    announced (role="alert")
 └───────────────────────────────────────────────┘
```

- The **Replace** card is never shown for a damaged file — the error appears where the
  file was chosen, before the user can commit to it (error prevention, not error recovery).
- The message is **plain language** (no internal table names, no "type") and is **announced
  to assistive technology** — `role="alert"` on the error node with focus moved to it when a
  pick fails (RVW-132, RVW-133 — cleared in this preview).
- **A valid file is unchanged:** counts card → Replace warning → Replace → reload as today.
- `restore()` re-checks before persisting, so the guard cannot be bypassed by a caller that
  skips the dialog. `rescue()` catches a storage-access failure and reports "nothing to
  rescue" instead of throwing out of a helper whose whole job is to stay safe.

**Empty / edge cases:** a file that is not JSON, not a KitchenMate backup, or from another app
keeps its current messages. A damaged file leaves every existing row and count untouched.

## Feature — TASK-016: the filter can only ever narrow

**Where:** `lib/recipe-filter` (`filterRecipes`), the `FilterBar` groups, `RecipesPage` and the
Planner's « Dinner tonight ».

**Today (the defect):** the filter builds one **AND-group per category** using *only the tags
present on the candidate recipes*. So a selected tag that no candidate carries contributes **no
constraint** — the list comes back **wider than what was asked**, and the user cannot tell why.

**After (the fix):** every selected tag always contributes a constraint, built from the full
tag **catalogue** (all 14 tags), not from the candidate list. A selection nobody matches gives
**zero results and the explicit empty state** — never a silently wider list. The `FilterBar`'s
groups come from the catalogue too, so a category or tag never disappears or shifts as the
candidate set changes.

```
 Recipes                                             [ filters ]
 ───────────────────────────────────────────────────────────────
  Cuisine ▸ [All] [Italian] [Chinese] …      Diet ▸ [All] [Vegan] [Vegetarian] …

 ┌───────────────────────────────────────────────┐
 │                                                │
 │   No recipes match this combination.           │  ← existing empty state
 │   Try removing a filter.                       │    (recipes.empty), now
 │                                                │    reachable for
 └───────────────────────────────────────────────┘    every tag combination
```

Same rule in « Dinner tonight » (`dinner.empty`) so the two screens agree.

**Walkthrough:**
1. Open **Recipes**, select a tag combination no recipe carries.
2. Before: the list stays wide (the selection was ignored). After: the empty state above.
3. Remove one filter → matching recipes return. No change to the unfiltered list.

**Edge / boundary cases:** an empty selection returns the whole list (unchanged); a recipe with
no tags still matches only an empty selection; the recommendation's ranking and cap are
untouched.

## UX Notes

Findings of the UX heuristic pass (Nielsen + WCAG 2.1 AA), `perspective: ux-advocate`,
tagged `[UX-HEURISTIC]`. HIGH findings were cleared before the validation Gate; MEDIUM are
presented as "things to watch"; LOW are recorded here.

**Resolved before the Gate**
- **RVW-132 (HIGH)** — the original rejection copy ("a value in 'recipes' has the wrong type")
  leaked an internal table name and the developer term *type* to a beginner cook. Reworded to
  *"This file can't be used — one of its recipes isn't in the right format. Nothing has been
  changed."*
- **RVW-133 (HIGH)** — the error node had no `role="alert"` / `aria-live`, unlike its siblings
  (`StorageErrorBanner`, `DinnerTonight`). TASK-013 now specifies `role="alert"` on the error
  with focus moved to it when a pick fails.

**Low**
- **RVW-137** — append a recovery hint to the restore message: *"Choose a different file, or
  use Save to make a fresh backup."* (Nielsen #9).
- **RVW-138** — measure `text-destructive` at 14px against the dialog's composited translucent
  background; darken the token for this surface if the ratio is below 4.5:1.
- **RVW-139** — render the error directly under the Save/Choose row rather than at the dialog
  foot, so cause and message stay adjacent.

**Good calls confirmed:** blocking before the write is textbook error prevention; deriving the
FilterBar groups from the catalogue is a real cognitive-load win; the two screens' empty-state
copy genuinely agrees (`en` / `zh` / `it`).

## Inform-tier Decisions

- Previewed the restore rejection at **file-choose time** rather than at Replace time —
  earlier is better UX, and `inspect()` already runs there. The final placement is a DESIGN
  decision for TASK-013.
- Showed TASK-016 with the **existing** empty-state strings, assuming no new copy is needed.
- Left TASK-017 / TASK-007 / TASK-018 without previews (no user-visible surface).
