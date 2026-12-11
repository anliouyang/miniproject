---
gse:
  id: TCP-007
  type: test-campaign
  title: "TASK-017 — toolchain upgrade"
  sprint: 3
  branch: gse/sprint-03/chore/toolchain-upgrade
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-017]
    implements: [REQ-102, DEC-014]
---

# TCP-007 — TASK-017 toolchain upgrade

**Command:** `npm run typecheck && npm test && npm run lint && npm run build` (from `Home&Food/`)
**Result:** pass

| Check | Result |
|---|---|
| typecheck | pass |
| test | 75/75 pass (19 files, vitest 5.1.2) |
| lint | pass — 0 errors, 1 pre-existing warning (unused `_url` in `src/lib/storage.ts`) |
| build | pass — vite 6.4.6, `dist/` built |

**Dependency changes**
- `vitest` 3.2.7 → **5.1.2**; `@vitest/coverage-v8` 3.2.7 → **5.1.2** — clears the tinypool ≤2.1.1 critical (prototype-pollution → RCE gadget).
- `i18next` 23.15.1 → **27.2.12** — clears the only *shipped* advisory (GHSA-6jcc-5g8w-32mx, moderate).
- `vite` → 6.4.6, plus `source-map-js` / `postcss` — cleared by the non-breaking `npm audit fix`.

**Advisory gate (DEC-014 acceptance)**
- `npm audit --omit=dev --audit-level=moderate` → **0** shipped advisories (was 1: i18next).
- `npm audit --audit-level=high` → **0** (was 4 high + 2 critical; 14 total → 0).

**Notes / residual risk**
- i18next 27 is a breaking major. The 75 tests pass and typecheck is clean, but there is **no explicit i18n regression test** — a manual check across the three locales (en / it / zh) is recommended. Recorded for REVIEW.
- `vite`'s declared range stays `^6.0.0`; the lockfile pins the fixed 6.4.6. `npm ci` (as in DES-010) installs the pinned, fixed version.

**Lockfile churn (review RVW-226)** — `npm audit fix` re-resolved ~90 `version` entries in `package-lock.json` (browserslist, caniuse-lite, nanoid, postcss, source-map-js, @jridgewell/*, picomatch, why-is-node-running, …) and added `update-browserslist-db`. **Runtime dependencies are untouched** (no diff line for react, react-dom, react-i18next, @radix-ui/*, @tanstack/*, @supabase/*, lucide-react), and `react-i18next@15.7.4`'s peer range covers i18next 27. Recorded because the change is wider than DEC-014's "scoped" wording implies.
