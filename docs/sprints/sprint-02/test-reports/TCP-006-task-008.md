---
gse:
  id: TCP-006
  type: test-campaign
  title: "TASK-008 — ARM64 nginx image for the static build"
  sprint: 2
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-008]
    implements: [REQ-103]
    decided_by: [DEC-007]
---

# Test Campaign — TCP-006

**Scope:** TASK-008 (config) — the multi-stage ARM64 image, the `.dockerignore`, and the TST-060 policy test.

## Result — 58 passed (58) + a passing container check

`cd 'Home&Food' && npm run typecheck && npm test && npm run lint && npm run build` → all four pass. 13 files / 58 tests (55 + 3 new TST-060). Lint 0 errors (1 pre-existing warning); build clean.

## Container check (REQ-103) — ran and passed

- `docker build --platform linux/arm64 -t kitchenmate:test ./Home&Food` → succeeded; image `arch=arm64`, 40.5 MB (built under emulation on an amd64 host).
- `curl -I http://localhost:8080/` → **HTTP/1.1 200 OK** (`nginx/1.31.11`).
- **No-secret assertion (positive, over the image contents):** 0 env-named files, 0 `supabase` / `VITE_SUPABASE` strings, 0 JWT-shaped tokens; the served root holds only the Vite output; `docker history` carries no secret `ARG`/`ENV`.

**Limitation:** the harness blocked reading `.env.local` (a secret-file guard — respected, not worked around), so the assertion matched the secret's *shape* (Supabase host, `VITE_SUPABASE*` names, JWT-shaped keys) rather than the literal values — the same secret class.

## Commits

- `0a78c29` — `Dockerfile` + `.dockerignore` + the TST-060 policy test.
