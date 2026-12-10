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