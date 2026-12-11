---
gse:
  id: TCP-011
  type: test-campaign
  title: "TASK-018 — coverage gate"
  sprint: 3
  branch: gse/sprint-03/chore/coverage-gate
  status: done
  created: "2026-12-11"
  author: agent
  traces:
    derives_from: [TASK-018]
    implements: [REQ-101, REQ-102, DES-009]
---

# TCP-011 — TASK-018 coverage gate

**Command:** `npm run typecheck && npm test && npm run test:coverage && npm run lint && npm run build` (from `Home&Food/`)
**Result:** pass

| Check | Result |
|---|---|
| typecheck | pass |
| test | **130/130** pass (24 files) — +43 cases (TST-067…070 table-driven, TST-071 ×4) |
| coverage | **82.75% lines** over `src/lib/**/*.ts` (threshold 80) — the same scope measured **70.17%** before the new ingredients tests |
| lint | pass — 0 errors, 1 pre-existing warning |
| build | pass |

**What changed**
- `vitest.config.ts` — `coverage.include` widened to `src/lib/**/*.ts`; 9 justified excludes; `thresholds.lines: 80`.
- `package.json` — a `test:coverage` script.
- `.github/workflows/ci.yml` — a named **Coverage gate** step, so the threshold is enforced by the pipeline rather than merely configured (RVW-191).
- `src/lib/ingredients.measures.test.ts` — **TST-067…070** (`canonicalUnit`, `toBaseMeasure`, `formatMeasure`, `guessCategoryId`), table-driven, against the app's real seed categories.
- `src/lib/coverage-gate.test.ts` — **TST-071 ×4**.

**Acceptance evidence (REQ-101)**
- **TST-071** reads the resolved config object: the include is `src/lib/**/*.ts`; the threshold ≥ 80; the exclude set **equals** the justified list; `test:coverage` exists and is wired into CI.
- **TST-067…070** — `ingredients.ts` line coverage **74.62% → 95.52%**.

**Honest note** — a blanket 80% over `src/lib` measured **70.17%** (nine non-pure modules: browser IO, config, dead code). The excludes are named in `test-strategy.md` and asserted exactly by TST-071, so the gate is a real 82.75% over the logic tree rather than a green number over a partly-untested one.

**TST-073** (no shipped advisory) has no runnable form — it needs the network, which the strategy's Test Data rule forbids in a test; it runs in CI and is recorded manually.
