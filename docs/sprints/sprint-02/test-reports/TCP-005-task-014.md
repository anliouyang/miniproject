---
gse:
  id: TCP-005
  type: test-campaign
  title: "TASK-014 — a failed save is visible, never silent"
  sprint: 2
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-014]
    implements: [REQ-104]
    decided_by: [DES-006]
---

# Test Campaign — TCP-005

**Scope:** TASK-014 (code) — route a failed local-store write to a visible app-shell banner.

## Result — 55 passed (55)

`cd 'Home&Food' && npm run typecheck && npm test && npm run lint && npm run build` → all four pass. 12 files / 55 tests (was 10/52). Lint 0 errors (1 pre-existing warning); build clean.

- **TST-057** — a forced write failure sets a visible error state (unit).
- **TST-058** — the message renders in the app shell, driving the real `App` (integration).
- auxiliary — a later successful write clears the state.

## Notes

- `persist()` now reports `write-failed` and clears on success; the `console.warn` is kept *in addition* (REQ-104 forbids console-only, not console).
- `local.rescue()` catches the rescue-path read failure (DES-006).
- The banner is not dismissible; it clears on a later successful write or on reload — the strict reading of "persistent, never silent".

## Commits

- `91fa532` — acceptance tests (TST-057/058), committed failing first (ATDD).
- `d75b338` — the error store, hook, banner, and the `persist` / `rescue` changes.

## Inform-tier Decisions (accepted as-is)

1. Split the surface: a framework-free error store in `lib` (keeps `lib` a leaf — passes the architecture scan) with a React binding in `hooks`, rather than a context.
2. The store records a `kind`; the banner maps it to i18n keys, so user-facing text lives in the locale files, not in `lib`.
3. The banner is not dismissible; it clears on a later successful `persist()` or on reload — the strict reading of "persistent, never silent".
4. `console.warn` retained *in addition* to the visible state (REQ-104 forbids console-only, not console).
