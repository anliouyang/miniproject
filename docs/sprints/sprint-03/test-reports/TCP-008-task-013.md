---
gse:
  id: TCP-008
  type: test-campaign
  title: "TASK-013 — backup-restore validation"
  sprint: 3
  branch: gse/sprint-03/feat/backup-restore-validation
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-013]
    implements: [REQ-007, DES-008]
---

# TCP-008 — TASK-013 backup-restore validation

**Command:** `npm run typecheck && npm test && npm run lint && npm run build` (from `Home&Food/`)
**Result:** pass

| Check | Result |
|---|---|
| typecheck | pass |
| test | 79/79 pass (20 files) — 4 new: TST-062 ×2, TST-063, TST-064 |
| lint | pass — 0 errors, 1 pre-existing warning (unused `_url`) |
| build | pass |

**Acceptance evidence (REQ-007)**
- **TST-062** — a payload whose row carries an object, and one with a `null` row, are refused; the store is unchanged. **Failing before the fix**: the object case was *silently accepted*, and the `null` case threw a raw engine error (`Cannot read properties of null`) straight to the user.
- **TST-063** — a valid backup still restores (the positive path).
- **TST-064** — `rescue()` cannot throw on a storage-access failure (already held; now pinned).

**What changed**
- `schema.ts` — declared `types` per table (numbers/booleans only where the seed data or a default proves them) + a new `validateRow()` rejecting a non-object row, a nested value, or a declared-type mismatch; `DamagedBackupError`.
- `client.ts` — one `readBackup()` shared by `inspect()` and `restore()`: full validation **before** any write, every message plain-language, `JSON.parse` wrapped so no engine text reaches the user.
- `BackupDialog.tsx` — the error node is `role="alert"` and receives focus on rejection; a file over 5 MB is refused before parsing.

**Test fix during production (ATDD 3.1 step 5 gate)** — the committed acceptance test compared whole snapshots, which embed a volatile `savedAt`; the assertion was corrected to compare stored content (no clock dependency — the test-strategy rule RVW-101).

**Residual risk**
- Rejection messages are English-only (the app's existing error surfacing was English). Localising them is outside TASK-013's scope.
