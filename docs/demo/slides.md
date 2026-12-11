# KitchenMate — final demo

**7 minutes · 4 parts · release v0.3.0**

> Every number below was produced by a command whose output is reproduced in the
> **Appendix** slide. Nothing is estimated.

---

## 1 · Intro — the domain, the user, the goals (1 min)

**Domain.** Home cooking and household meal planning. The household keeps its
recipes, pantry and shopping list on the kitchen device.

**The problem.** At 6 pm the cook cannot tell which of her **53 saved recipes** she
can cook from what is already at home. So she opens recipes one by one, buys
duplicates, or orders out.

**The user.** One person: the cook who plans weeknight dinners, shops once a week,
and keeps the pantry on the household's kitchen device. The others eat the result —
they are not separate users in this slice.

**The goals of the product.**

1. **Answer « what can we cook tonight? »** from the pantry she already has —
   filtered by the library's own tags, ranked by how few ingredients are missing
   (zero first, ties alphabetical).
2. **Turn a near-miss into a purchase** — name the missing ingredients and push
   them onto the shopping list in one action, without duplicating rows.
3. **Make the answer trustworthy** — the matching and ranking are pure, table-driven
   functions; the four checks run in CI; the coverage gate is enforced; the static
   image builds and serves.

---

## 2 · Delivered (2 min)

### Features — requirement id · name · delivered or in the backlog

| REQ | Feature | Status |
|---|---|---|
| REQ-001 | Keep a pantry by name (one row per distinct name, survives a reload) | **delivered** |
| REQ-002 | Recommend dinner from the pantry, narrowed by tags | **delivered** |
| REQ-003 | Turn a near-miss into a shopping list (idempotent, check survives reload) | **delivered** |
| REQ-004 | The recipe library carries complete tags (all 53 recipes, 4 categories) | **delivered** |
| REQ-005 | The existing planner and screens keep working | **delivered** |
| REQ-006 | Restaurants is not reachable from navigation | **backlog** — TASK-010 (still in the menu) |
| REQ-007 | Restoring a backup is safe and validated (a damaged file changes nothing) | **delivered** |

### Qualities — non-functional requirement id · quality · target · met?

| NFR | Quality | Target | Met? |
|---|---|---|---|
| REQ-101 | Maintainability | ≥ 80 % line coverage over `src/lib/**/*.ts`, threshold enforced by the test command | **met** — 83.4 % |
| REQ-102 | Maintainability | the four checks green **in CI**, no new `any`, 0 shipped advisories | **met** — CI green, `npm audit` 0 |
| REQ-103 | Compatibility | ARM64 image builds; the container answers `GET /` with HTTP 200; no secret baked in | **met** |
| REQ-104 | Reliability | a failed store write is visible in the same interaction, never console-only | **met** |

### Artefacts — kind · what · where

| Kind | What | Path |
|---|---|---|
| Code | matching, missing-count and ranking — the pure spine | `Home&Food/src/lib/{recipe-filter,recommendation,ingredients}.ts` |
| Code | the local-first store (a Supabase-shaped client over `localStorage`) | `Home&Food/src/lib/local-db/` |
| Code | the screens — « Dinner tonight » on the Planner, Recipes, Pantry, Shopping | `Home&Food/src/{pages,components}/` |
| Tests | 25 files, 135 tests — unit, integration, policy | `Home&Food/src/**/*.test.ts(x)` |
| Specification | requirements REQ-001…104 with Given/When/Then acceptance criteria | `docs/sprints/sprint-03/reqs.md` |
| Design | the 14 recorded decisions + the carried system overview | `.gse/decisions.md`, `docs/sprints/sprint-03/design.md` |
| Test strategy + evidence | what is tested at which level, and the six campaigns | `docs/sprints/sprint-03/test-strategy.md`, `docs/sprints/sprint-03/test-reports/` |
| CI | the four checks + both advisory gates, SHA-pinned actions | `.github/workflows/ci.yml` |
| Container | multi-stage ARM64 nginx image | `Home&Food/Dockerfile` |

---

## 3 · Numbers (2 min)

**Counted with `git ls-files` + `wc -l`** (commands and raw output in the Appendix):

| What | Files | Lines |
|---|---|---|
| Source code — `Home&Food/src`, `.ts`/`.tsx`, tests excluded | 82 | **10 497** |
| Tests — `Home&Food/src/**/*.test.ts(x)` | 25 | **2 700** |
| Documentation — `docs/`, `.md` | 45 | **5 446** |
| GSE-One working state — `.gse/`, `.yaml`/`.md` | 23 | **2 499** |
| Test result | 25 test files | **135 passing / 135** |

**Coverage — `npx vitest run --coverage`** (whole logic tree; nine non-logic modules excluded and named in the test strategy):

| Scope | % Stmts | % Branch | % Funcs | % Lines |
|---|---|---|---|---|
| **All files** | 78.58 | 63.53 | 82.35 | **83.4** |
| `lib` | 75.30 | 60.07 | 83.33 | 83.78 |
| · `ingredients.ts` | 92.50 | 87.69 | 93.33 | 95.52 |
| · `recommendation.ts` | 97.36 | 57.57 | 100 | 100 |
| · `recipe-filter.ts` | 72.72 | 58.33 | 100 | **78.26** |
| · `shopping-list-action.ts` | 75.00 | 50.00 | 100 | 100 |
| · `pick-lang.ts` | 100 | 75.00 | 100 | 100 |
| `lib/local-db` | 80.60 | 66.44 | 81.89 | 83.18 |
| · `schema.ts` | 92.15 | 87.87 | 81.81 | 97.50 |
| · `migrations.ts` | 100 | 80.00 | 100 | 100 |
| · `client.ts` | 76.15 | 61.57 | 80.00 | 78.93 |

> **Read honestly:** the aggregate clears the gate, but `recipe-filter.ts` sits at
> 78.26 % — the candidate fallback added in the sprint-3 fix pass (lines 57–62) is
> not covered by a test. It is a real gap, not a rounding artefact.

---

## 4 · GSE-One — strengths and weaknesses (2 min)

*(my own assessment — the agent only tightened the wording)*

### Strengths

- **A complete engineering pipeline.** Every stage of development is covered, and the whole procedure is locked into one conscientious, disciplined environment.
- **It enforces best practice.** The agent pushes good practice at every stage, steering the model toward deliberate, code-specific results instead of copying bad habits.
- **It raises the floor across models.** It lifts the performance of whichever LLM you use, so the outcome depends less on the model you happened to pick.

### Weaknesses

- **Agent performance drifts.** Behaviour drifts over a long session — a common failure mode, and one I felt in this project.
- **Technical barriers remain.** It still asks a lot of someone from a non-technical background — understandable, but real.
- **Hard to stay on top of progress.** Following what had actually been built, and reading back through the build history, was difficult for me.

---

## Appendix — the commands run, and their output

### Counting (repository root)

```
$ git ls-files 'Home&Food/src' | grep -E '\.tsx?$' | grep -v '\.test\.' > /tmp/km_code.txt
$ wc -l < /tmp/km_code.txt
82
$ xargs wc -l < /tmp/km_code.txt | tail -1
   10497 total

$ git ls-files 'Home&Food/src' | grep -E '\.test\.tsx?$' > /tmp/km_tests.txt
$ wc -l < /tmp/km_tests.txt
25
$ xargs wc -l < /tmp/km_tests.txt | tail -1
    2700 total

$ git ls-files 'docs' | grep -E '\.md$' > /tmp/km_docs.txt
$ wc -l < /tmp/km_docs.txt
45
$ xargs wc -l < /tmp/km_docs.txt | tail -1
    5446 total

$ git ls-files '.gse' | grep -E '\.(yaml|md)$' > /tmp/km_gse.txt
$ wc -l < /tmp/km_gse.txt
23
$ xargs wc -l < /tmp/km_gse.txt | tail -1
    2499 total
```

### Tests

```
$ cd Home&Food && npm test
 Test Files  25 passed (25)
      Tests  135 passed (135)
```

### Coverage

```
$ cd Home&Food && npx vitest run --coverage
```

```
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|-------------------
All files          |   78.58 |    63.53 |   82.35 |    83.4 |
 lib               |    75.3 |    60.07 |   83.33 |   83.78 |
  categories.ts    |      50 |        0 |      50 |      60 | 94-97
  date.ts          |   58.33 |      100 |   66.66 |   58.33 | 11-15
  ingredients.ts   |    92.5 |    87.69 |   93.33 |   95.52 | 203,256-257
  pick-lang.ts     |     100 |       75 |     100 |     100 | 14
  recipe-filter.ts |   72.72 |    58.33 |     100 |   78.26 | 57-62
  ...mmendation.ts |   97.36 |    57.57 |     100 |     100 | 42-83,136-148
  ...ist-action.ts |      75 |       50 |     100 |     100 | 46-73
  shopping-list.ts |   58.11 |    46.55 |      40 |   72.22 | ...56-257,267-271
 lib/local-db      |    80.6 |    66.44 |   81.89 |   83.18 |
  client.ts        |   76.15 |    61.57 |      80 |   78.93 | ...92-893,914-918
  migrations.ts    |     100 |       80 |     100 |     100 | 40,58-61,96,109
  schema.ts        |   92.15 |    87.87 |   81.81 |    97.5 | 111
-------------------|---------|----------|---------|---------|-------------------

=============================== Coverage summary ===============================
Statements   : 78.58% ( 668/850 )
Branches     : 63.53% ( 359/565 )
Functions    : 82.35% ( 140/170 )
Lines        : 83.4% ( 593/711 )
================================================================================
```

### Tooling notes

- **TypeScript coverage:** `@vitest/coverage-v8` is already declared at `^5.1.2`,
  the same version as `vitest ^5.1.2` — **nothing had to be installed**, and the
  coverage run changed **no tracked file** (`git status` after the run shows only an
  untracked file of mine, unrelated).
- **Python coverage:** not applicable — this project is TypeScript/Vite only, so the
  `uv run --with pytest-cov …` form was not used.
