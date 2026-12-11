---
gse:
  type: release
  sprint: 2
  version: "0.2.0"
  tag: v0.2.0
  commit: 92d1590
  status: done
  created: "2026-12-11"
  updated: "2026-12-11"
  traces:
    implements: [TASK-019, TASK-006, TASK-003, TASK-004, TASK-014, TASK-008]
---

# Release v0.2.0 — Sprint 2

## Overview

Sprint 2 made the recommendation **visible and actionable**: the « Dinner tonight » section now renders on the Planner, a near-miss becomes a shopping list in one idempotent action, a failed save surfaces instead of vanishing, and the app builds and serves as an ARM64 image. The sprint also found and fixed a latent ranking bug shipped in sprint 1.

## What's New

### Features
- **« Dinner tonight » section** on the Planner — ranked recipes with their missing ingredients, filterable, with an explicit empty state (TASK-003, REQ-002).
- **Add a recommendation's missing ingredients to the shopping list**, idempotently — one line per ingredient, tick state preserved (TASK-004, REQ-003, DEC-009).
- **A failed save is visible** — a persistent app-shell banner, never a silent loss (TASK-014, REQ-104).

### Improvements
- The four checks and the dependency audit now run in `Home&Food/` (TASK-019, REQ-102).
- Regression baseline pinning the planner and shopping list (TASK-006, REQ-001/REQ-005).
- ARM64 nginx image + `.dockerignore`; container serves `GET /` = 200 (TASK-008, REQ-103, DEC-007).

### Bug Fixes
- **Ranking comparator regression (sprint 1, RVW-046)** — `recommendDinner` returned an unsorted list; the sprint-1 tests used 1–2 element arrays and passed by luck. Fixed + multi-element regression test.
- Manual shopping-list write paths now carry the canonical `item_key` (RVW-090).
- The add-missing action no longer re-derives identity from display text (RVW-091).
- Shopping-list dismissals are migrated, not cleared, on upgrade (RVW-105).

## Quality Summary

| Metric | Value |
|---|---|
| Tests | **75 passing**, 0 failing (19 files) |
| Test levels run | unit · integration · e2e · policy |
| Coverage | ≥ 96.8 % lines on the measured modules |
| Review findings | **2 HIGH + 15 MEDIUM fixed**; 25 LOW open (deferred to the pool) |
| Health score | **6.63 / 10** |
| Security findings | 0 HIGH/MEDIUM; 3 LOW hardening notes |

## Known Issues

- 25 LOW review findings deferred (accessibility target, base-image digest pinning, unprivileged nginx, build-context trimming, a11y nits, etc.) — tracked in `review.md`.
- **REQ-006 (Restaurants hidden)** — not delivered; TASK-010 deferred (DEC-008).
- **REQ-102's CI form** — deferred (TASK-007, DEC-008); the checks run locally from `Home&Food/`.
- **REQ-101 coverage gate** — not enforced; TASK-018 deferred.
- The image's **no-secret check is shape-based** (literal `.env.local` values were blocked from the agent harness).
- **TST-059** (ARM64 image) is a recorded manual check, not an automated test.
- Deployment to the server is **not** part of this sprint (a separate `/gse:deploy` step).

## Sprint History

- **Sprint 1** — "prove the engine before the screen" — 4 tasks, 10 points, tagged `v0.1.0`.
- **Sprint 2** — "make the recommendation visible and actionable" — 6 tasks, 12 points, tagged `v0.2.0`.
