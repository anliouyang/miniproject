---
gse:
  id: REL-003
  type: release
  sprint: 3
  version: "0.3.0"
  tag: v0.3.0
  commit: "17b8d2a"
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    implements: [TASK-017, TASK-013, TASK-016, TASK-007, TASK-018]
    derives_from: [PLN-003]
---

# Release v0.3.0 — Sprint 3

> "Make the engineering evidence real."

## Overview

Sprint 3 delivered no new user-facing feature. It closed the gap between what the
project *claimed* and what the pipeline could *prove*: the toolchain advisories are
cleared and audited in CI, a damaged backup can no longer brick the app, the tag
filter can never return more than was asked for, and the coverage number now
measures the whole logic tree with the threshold enforced. Five tasks, 11/12
points, 135 tests, coverage 83.4%.

## What's New

### Features
- **`TASK-013`** (REQ-007) — a backup file whose rows carry a wrong value is
  **refused** with a plain-language message and changes nothing; the refusal is
  announced to assistive technology and receives focus. Previously such a file was
  accepted, written, and white-screened the app — a state a reload did not clear.
- **`TASK-016`** (REQ-002 criterion 11, REQ-005 criterion 3) — the tag filter
  **narrows, never widens**: the constraint groups come from the tag catalogue, so
  a selection that matches nothing returns nothing. The private duplicate filter in
  the recipe picker was deleted — there is one filter engine.

### Improvements
- **`TASK-017`** (REQ-102) — toolchain upgraded: `vitest` 3→5, `i18next` 23→27,
  `vite`/`source-map-js`/`postcss` refreshed. **14 advisories → 0** (was 2 critical,
  4 high, 8 moderate — including the one *shipped* advisory, i18next).
- **`TASK-007`** (REQ-102) — **CI is live**: the four checks plus both advisory
  levels, run from `Home&Food/`, with actions pinned to commit SHAs, a read-only
  token and `npm ci`.
- **`TASK-018`** (REQ-101) — the **coverage gate is real**: measured over
  `src/lib/**/*.ts` (nine justified excludes), threshold 80%, enforced by
  `npm run test:coverage` in CI. `ingredients.ts` gained table-driven tests
  (`canonicalUnit`, `toBaseMeasure`, `formatMeasure`, `guessCategoryId`).

### Bug Fixes
- Post-review fix pass (30 findings closed, including 2 CRITICAL): the false
  "verified" labels on REQ-005/REQ-101 were fixed at the source, the filter can no
  longer widen when the catalogue is unavailable, and the CI policy test now scans
  active lines rather than raw text.

## Quality Summary

| Measure | Value |
|---|---|
| Tests | **135 passing / 135** (25 files) |
| Coverage | **83.4%** lines over `src/lib/**/*.ts` (threshold 80) |
| Review findings | 50 raised — 30 fixed, 2 deferred (TASK-026), 18 LOW non-blocking |
| Open HIGH findings | **0** |
| Advisories | **0** (shipped and toolchain) |
| CI | green on the merge tip (`48790388551`) |
| Health | **7.3 / 10** (from 6.63 at sprint start) |

## Known Issues

- **16 LOW findings remain open** (non-blocking, cosmetic/maintainability):
  RVW-157, 159, 161, 162, 163, 164, 171, 172, 173, 174, 184, 185, 212, 213, 215, 229.
- **Refusal messages are English-only** in a three-locale app (RVW-210) and the
  filter chips are ungrouped for assistive technology (RVW-214) — both tracked as
  pool **TASK-026**.
- **REQ-006** (hide Restaurants) is still deferred (TASK-010, pool); the dead
  `src/lib/supabase.ts` module remains in the tree (not bundled — nothing imports it).
- **TST-073** (no shipped advisory) has no runnable local test by design — it needs
  the network, which the strategy's Test Data rule forbids; it runs in CI.

## Sprint History

- **Sprint 1** — the recommendation spine: pure filter/ranking, tests, « Dinner tonight », deploy.
- **Sprint 2** — make it visible and actionable: the rendered section, add-missing → shopping list, persistence, container; delivered `v0.2.0`.
- **Sprint 3 (this)** — make the engineering evidence real: CI, coverage gate, toolchain, restore validity, filter correctness; delivered **`v0.3.0`**, 5/5 tasks, goal met.
