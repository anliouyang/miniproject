---
gse:
  id: TCP-001
  type: test-campaign
  title: "TASK-019 — point the pre-merge checks at the app directory"
  sprint: 2
  status: done
  created: "2026-12-10"
  author: agent
  traces:
    derives_from: [TASK-019]
    implements: [REQ-102]
    decided_by: [DEC-007]
---

# Test Campaign — TCP-001

**Scope:** TASK-019 (config) — the four checks and the dependency audit run from the app directory.

## Command results (run from `Home&Food/`)

| # | Command | Result | Exit |
|---|---|--------|:---:|
| 1 | `npm run typecheck` | pass — no errors | 0 |
| 2 | `npm test` | pass — 5 files, 36 tests | 0 |
| 3 | `npm run lint` | pass — 1 warning (`_url` unused, `src/lib/storage.ts:70`) | 0 |
| 4 | `npm run build` | pass — 1772 modules, `dist/` written | 0 |
| — | configured `git.pre_merge_check` end-to-end | pass (exit 0) | 0 |

## Dependency audit

Now scans `Home&Food/package-lock.json` (previously `ENOLOCK` at the repo root). Reports **1 moderate** shipped advisory (`i18next`), tracked by TASK-017.

## Notes

- `Home&Food` contains `&`, so the directory must be quoted (`cd 'Home&Food'`); the unquoted form is a shell syntax error. The sub-agent caught this and quoted it.
- Lint passes with a warning; making warnings fail the build is TASK-015 (deferred).
- The app directory is recorded in `.gse/config.yaml → project.app_dir` (new field).

## Inform-tier Decisions (accepted as-is)

1. Quoted the app directory (`cd 'Home&Food'`) — required because `&` is a shell operator; the naive unquoted form breaks.
2. Added `project.app_dir: "Home&Food"` to `.gse/config.yaml` as the single explicit record of the app root (a new, non-stock field; no audit check flags unknown keys).
3. Committed only `.gse/config.yaml` as the deliverable; the orchestrator's bookkeeping was committed separately so the scope diff stayed clean.
