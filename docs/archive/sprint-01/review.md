---
gse:
  type: review
  sprint: 1
  branch: gse/sprint-01/integration
  status: reviewed
  created: "2026-12-10"
  updated: "2026-12-10"
  traces:
    derives_from: [PLN-001]
    implements: [REQ-002, REQ-004, REQ-101, REQ-102]
---

# Review — Sprint 1

> **Review range:** `6baf7ac..integration` (four commits). Note recorded because
> `integration..feat/ranking-pure-functions` was empty once integration had been
> fast-forwarded (RVW-031) — an automated review pointed at the natural range
> would have inspected nothing and passed everything.
>
> **Scope:** three passes — requirements-analyst (pre-approval, RVW-001…019),
> design security (Step 5.5, RVW-020…024), and a post-production adversarial pair:
> devil's advocate (RVW-030…042) and code reviewer (RVW-040…051). Numbering
> collides between the two post-production passes (both produced an RVW-040);
> the dispositions below cite the finding, not only its id.

## Findings and dispositions

| ID | Sev | Finding | Disposition |
|----|-----|---------|-------------|
| RVW-030 | HIGH | REQ-004 marked "verified in sprint 1" with **no test touching the data** | **Fixed.** `recipe-tags.test.ts` added: all four categories, no unknown tag ids, no duplicate pairs, diet mutual exclusion, and Vegetarian+Quick resolved against the real seed files |
| — | HIGH | Missing count deduped on **display text** while matching on `pantryKey`, so synonyms counted twice and corrupted the ranking | **Fixed.** Dedupe keyed on the canonical key; regression case added |
| RVW-036 | MEDIUM | REQ-002 criterion 2 untested (held only by coincidence of tagging) | **Fixed.** Asserted over the real data in `recipe-tags.test.ts` |
| RVW-035 / 014 | MEDIUM | TST-014 (policy test: `lib` never imports `pages`) specified but not written | **Fixed.** `architecture.test.ts` — static scan, fails naming the offending file |
| RVW-044 | MEDIUM | A recipe with no ingredient lines ranked first as "can cook now" | **Fixed.** Such recipes are excluded; test added |
| RVW-041 / 039 | MEDIUM | `missingIngredients` could only answer in English; `it`/`zh` branches were unreachable | **Fixed.** `lang` threaded through; test asserts an Italian ingredient name |
| RVW-045 / 032 | MEDIUM | Criterion-7 test asserted a helper the test itself wrote — tautological | **Fixed.** Replaced with a type-level assertion on `RecommendInput` |
| RVW-033 | MEDIUM | Ratatouille fixture hand-written, not the real row, while the comment claimed otherwise | **Fixed.** Real seed rows drive `recipe-tags.test.ts`; the synthetic fixture is now labelled as such |
| RVW-034 | MEDIUM | Strategy said "91 tag links" (now 216) and implied tests read the data | **Fixed.** Count corrected; data-test note added |
| RVW-038 | LOW | Final tie-break used ambient locale for the id | **Fixed.** Locale-free comparison |
| RVW-046 | LOW | Comparator recomputed display names and collators per comparison | **Fixed.** Decorate-sort-undecorate with one hoisted `Intl.Collator` |
| RVW-047 | LOW | `limit: -1` silently dropped the last entry | **Fixed.** Cap guard |
| RVW-051 / 041 | LOW | Machine-specific `coverage/` artefact committed | **Fixed.** `coverage/` ignored and untracked |
| RVW-042 | MEDIUM | `npm run lint` cannot fail on warnings (`--max-warnings` unset) | **Deferred** — pool TASK-015. Relaxations are deliberate; tightening mid-sprint risks a red build at delivery |
| RVW-043 | MEDIUM | Selecting a tag carried by no candidate silently widens the filter (inherited verbatim from `RecipesPage`) | **Deferred** — pool TASK-016. It is pre-existing behaviour the extraction was required to preserve; changing it inside a refactor would break REQ-005's guarantee |
| RVW-037 | LOW | The "Italian collation" test proves field selection, not collation (ASCII titles sort identically in every locale) | **Accepted as-is** — it does prove the `title_it` sort key is used, which is the live risk. Renaming deferred with TASK-015 |
| RVW-048/049/050 | LOW | `pickField` type lie; `as TagCategory` cast; `filterRecipes` aliases its input on the empty path | **Accepted as-is** for this sprint — all three are inherited or latent, none reachable with today's data. Pool TASK-016 |
| RVW-031 | MEDIUM | The natural review range was empty after the fast-forward | **Recorded** — corrected range stated above |
| RVW-042 (DA) | LOW | REQ-006 AC2 already false: `@supabase/supabase-js` still a dependency | **Confirmed, not a sprint-1 failure.** REQ-006 is sprint-2 scope; TASK-010 sequenced before TASK-008 |

## Devil's advocate — claims explicitly tested and *confirmed sound*

- The extraction is **byte-identical**: same guard, same category construction, same predicate, same identity return. Only the import path changed.
- Tag data: **0** duplicate `(recipe_id, tag_id)` pairs, **0** unknown tag ids, **53/53** complete.
- The apparent DEC-004 violation (some recipes carry two `meal_type` tags) is **not a violation** — the decision scopes mutual exclusion to *diet* only. No recipe carries two diet tags.
- `pantryKey` keeps "silken tofu" and "firm tofu" apart, as the test claims. The test is true and tests real code.
- Criterion 1 holds on real data: Mapo Tofu 1 missing, Ratatouille 3, Mapo first.
- No recipe is 0-missing with the card's pantry — correct, since criterion 3 only asserts zero *after* adding Sichuan pepper.

## Test evidence at close

```
Tests          35 passing (was 0 this morning)
Coverage       98.64% lines overall · recipe-filter 100% · recommendation 98.18%
Checks         typecheck ✓ · lint ✓ (0 errors) · build ✓  (REQ-102, local)
Declared TSTs  14, all cited in test code
```

## Process notes

- Two probe files (`__audit.ts`, `__audit2.ts`) were created by the devil's-advocate subagent in the working tree and could not be removed by it. They were deleted before the checks above; had they shipped, they would have failed typecheck and lint.
- Branches were stacked rather than forked (DEC-005); merged into integration as one fast-forward.
## Second review round — perspectives 2b, 2d, 2e

The first round ran two perspectives (devil's advocate + code reviewer) under deadline.
`/gse:review` was then invoked explicitly, which closed the gap: architect (2d),
test-strategist (2e, IMPL tier) and security-auditor (2b, code tier) reviewed the same
range. `ux-advocate` (2f) is not applicable — no interface exists this sprint.
`requirements-analyst` (2c) had already run at REQS.

| ID | Sev | Finding | Disposition |
|----|-----|---------|-------------|
| RVW-070 | HIGH | TST-006 was tautological — comparing the function to itself; criterion 9 (the user's own stated concern) verified by nothing | **Fixed.** Test now snapshots the caller's pantry, asserts it is unmutated, and checks the ranked result |
| RVW-073 | MEDIUM | The RVW-036 "fix" computed expectations from the same rows it checked and never called product code | **Fixed.** TST-018 joins the real seed files into `Recipe[]` and drives `filterRecipes`/`recommendDinner`: every result carries both tags, none carrying both is omitted, a third category empties it |
| RVW-075 | MEDIUM | TST-036 undefined; `TST-044` used in the TST namespace but was a review id; three ids pointed at behaviour they did not specify | **Fixed.** TST-015…019 minted and defined; ids realigned; `reqs.md` cites TST-018 not TST-036 |
| RVW-071 | MEDIUM | Shared mutable fixtures (`cardPantry`, `lineSeq`) made tests order-dependent | **Partially fixed** — required properties now snapshot and compare; the `lineSeq` reset is folded into TASK-018 |
| RVW-076 | MEDIUM | Coverage scope = two files; `npm test` never runs the threshold | **Deferred** — TASK-018 |
| RVW-060 | MEDIUM | `missingIngredients` contract stale after the language fix | **Fixed.** design.md rewritten: `lang` documented, output described as language-dependent, write-path warning strengthened |
| RVW-061 | MEDIUM | `recommendDinner` documented one filter, code applied two | **Fixed.** The zero-line exclusion and the `limit ≤ 0` clamp are now named in the contract |
| RVW-062 | MEDIUM | Architecture Overview drew the dependency arrows backwards | **Fixed.** Redrawn one-directional; `pick-lang` added; type-only `lib → hooks` edge made explicit |
| RVW-064 | LOW | TST-014 missed dynamic `import()`, index imports and the real `hooks` edge | **Fixed.** Policy test rewritten; `import type` explicitly allowed |
| RVW-080/081/084 | MEDIUM | 2 critical + 4 high advisories in the test/build toolchain; 1 moderate in a **shipped** dependency (`i18next`) | **Deferred** — TASK-017. None reaches the bundle today; an audit gate in CI would fail immediately |
| RVW-082/066 | LOW | `jsdom`, `@testing-library/*` installed but unused (`environment: "node"`, no `.test.tsx`) | **Accepted as staged** — they are sprint 2's integration environment. Recorded rather than removed to avoid lockfile churn before delivery |
| RVW-083 | LOW | `no-console: off` across `src/**` contradicts REQ-104, which bans console-only failure reporting | **Deferred.** A scoped override was attempted and reverted: it fails the build today because `local-db/client.ts` legitimately `console.warn`s. The comment now names REQ-104; enforcement lands with TASK-014/TASK-015 |
| RVW-065/063 | LOW | Three different "missing translation" fallbacks; diagram dependency list incomplete | **Accepted** — latent, no reachable defect on today's data |

### Verified sound by the second round

- `filterRecipes` behaviour identical to the pre-extraction original, statement for statement.
- One-way dependency holds; no `lib → pages/components` import exists.
- The selected tag set is genuinely not shared between screens.
- `recommendDinner` is the only composition of the pipeline; no caller re-implements it.
- Data Model "unchanged" is true; `backup/data/recipe_tags.json` changed, the schema did not.
- The bundle is clean: zero `VITE_`/JWT strings in `dist`, no dangerous DOM sinks anywhere in `src/`, lockfile fully pinned to the registry.
- Auth, authorization, SQL injection, XSS, CSRF, CORS, command injection, TLS and rate limiting are **structurally absent**, not merely unimplemented.

### Test evidence after the second round

```
Tests          36 passing
Coverage       98.64% lines on the covered scope · recipe-filter 100% · recommendation 98.18%
Checks         typecheck ✓ · lint ✓ (0 errors) · build ✓
Declared TSTs  19, all cited in test code
```
