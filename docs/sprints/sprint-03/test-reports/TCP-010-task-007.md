---
gse:
  id: TCP-010
  type: test-campaign
  title: "TASK-007 — CI workflow"
  sprint: 3
  branch: gse/sprint-03/chore/ci-workflow
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-007]
    implements: [REQ-102, DES-010]
---

# TCP-010 — TASK-007 CI workflow

**Command:** `npm run typecheck && npm test && npm run lint && npm run build` (from `Home&Food/`)
**Result:** pass

| Check | Result |
|---|---|
| typecheck | pass |
| test | 87/87 pass (22 files) — 4 new: TST-072 ×4 |
| lint | pass — 0 errors, 1 pre-existing warning |
| build | pass |

**What changed**
- `.github/workflows/ci.yml` (new) — the four checks from `Home&Food/`, `npm ci`, both advisory levels as **named** steps, actions pinned to commit SHAs (`actions/checkout@11d5960a…`, `actions/setup-node@49933ea5…`), `permissions: contents: read`, and **no secrets** (INT-001).

**Acceptance evidence (REQ-102)**
- **TST-072 ×4** — a static policy scan of the workflow: the four commands run from the app directory; both advisory gates present; every `uses:` pinned to a 40-character SHA; read-only token; lockfile install; no secret reference.

**Not yet observable**
- The runtime half of TASK-007's acceptance — *"a deliberately broken ranking rule makes the run red"* — can only be seen on GitHub once this commit is pushed. It is a follow-up verification (release notes), not asserted locally.
