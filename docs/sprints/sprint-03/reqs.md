---
gse:
  type: requirement
  sprint: 3
  branch: gse/sprint-03/integration
  elicitation_summary: "No new features this cycle — the five cycle-3 tasks are corrections (filter correctness, restore validation) and delivery gates (CI, coverage, toolchain). User confirmed the carried requirement set and the amendments below."
  traces:
    derives_from: [PLN-003]
    decided_by: [DEC-011]
  status: approved
  carried_from: 2
  created: "2026-12-11"
  updated: "2026-12-11"
---

# Requirements — Sprint 3

> Seeded by `/gse:compound` Step 4.5 — Sprint Consolidation (Full mode), carried from sprint 2.
> This file is the COMPLETE current state: every REQ, active and retired. The first activity
> that edits it sets `status: draft`.

> ID convention: REQ-001..REQ-099 for functional requirements, REQ-101..REQ-199
> for non-functional requirements. The `type` field per REQ remains authoritative.
> IDs are project-unique and never reused.
>
> **`Verified in:`** records the sprint whose tests can actually exercise the requirement.
> A Must requirement verified later still blocks the sprint that delivers it, not this one —
> see the Sprint coverage column of the Traceability Matrix.

## Functional Requirements

### REQ-001 — Keep a pantry by name

- **Feature:** pantry
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — verified in sprint 2 (TASK-006); the behaviour already exists, this REQ pins it
- **Verified in:** sprint 2 (TASK-006 regression test) — the behaviour already exists; this REQ pins it.
- **Type:** functional
- **Actor:** the household cook
- **Capability:** add and remove pantry items by name, with one row per distinct name, surviving a reload
- **Rationale:** the pantry is the input to every recommendation; duplicate or vanishing rows make the answer untrustworthy
- **Priority:** Must
- **Semantics:** "distinct name" means **case-insensitive equality of the English name** — the existing unique index `idx_pantry_items_name_lower` on `name_en`, whose 23505 collision the add path deliberately swallows. Canonical synonyms (scallions / spring onions) are folded **for matching only**, never for pantry identity: adding "scallions" next to "spring onions" yields two rows, and both satisfy a recipe needing scallions.
- **Acceptance Criteria:**
  1. Given a pantry holding silken tofu, white rice, spring onions and chili, when I add silken tofu again, then the pantry still holds exactly 4 rows.
  2. Given a pantry holding "Silken Tofu", when I add "silken tofu", then the pantry still holds one row for it (case-insensitive identity).
  3. Given those rows, when I reload the app, then the same rows are present.
  4. Given I remove white rice, when I reload, then white rice is absent and the other rows remain.
- **Traces:** derives_from (INT-001) | tested_by (TST-052, TST-053) | supersedes (—) | superseded_by (—)

### REQ-002 — Recommend dinner from the pantry, narrowed by tags

- **Feature:** recommendation
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — UI criteria (1–4) now in scope (TASK-003); sprint 3 — criterion 11 added: a tag selection no candidate carries yields an empty list, never a wider one (TASK-016)
- **Verified in:** sprint 1 for the pure logic (criteria 5–10, TASK-002); sprint 2 for the screen (criteria 1–4, TASK-003); sprint 3 for criterion 11 (TASK-016, TST-065 / TST-066).
- **Type:** functional
- **Actor:** the household cook at 6 pm
- **Capability:** see which saved recipes she can cook tonight from the pantry she currently has, ranked by how few ingredients are missing, narrowed by the library's existing tag filters
- **Rationale:** the app already stores recipes and a pantry but never answers « what can we cook tonight? »
- **Priority:** Must
- **Semantics:** filters reuse the recipe library's `FilterBar` and `filterRecipes` — **OR within a tag category, AND across categories, « All » by default, untagged recipes only under « All »**. Matching uses the app's existing canonical names (`pantryKey` / `canonicalName`). Ranking is fewest missing first; zero first; **ties alphabetical** and nothing further (OQ-002). Result is capped at 10 only when more than 10 match.
- **Acceptance Criteria:**
  1. Given a pantry of silken tofu, spring onions, doubanjiang, white rice and onion, when I open « Dinner tonight » with no filter, then 10 recipes are listed and Mapo tofu (1 missing) appears before ratatouille (3 missing).
  2. Given the same pantry, when I select Vegetarian and Quick, then **every listed recipe carries both selected tags, no recipe carrying both is omitted, and both Pesto Pasta and Zesty Garlic & Herb Linguine appear**; when I then also select Chinese, then 0 recipes and an explicit empty state are shown.
  3. Given Sichuan pepper is added to the pantry, when I open « Dinner tonight », then Mapo tofu shows « can cook now » (0 missing) and appears among the zero-missing results, ordered per criterion 6.
  4. Given 12 recipes pass the filters, when the list renders, then only the 10 with the fewest missing are shown; given 7 pass, then all 7 are shown.
  5. Given a recipe needing scallions and a pantry holding spring onions, when the recommendation runs, then the recipe counts scallions as available.
  6. Given ties in missing count, when the list renders, then tied recipes are ordered alphabetically by name.
  7. Given the shopping list contains Sichuan pepper but the pantry does not, when I open « Dinner tonight », then Mapo tofu still counts Sichuan pepper as missing — the recommendation never reads the shopping list.
  8. Given I add or remove a pantry item, when I return to « Dinner tonight », then the ranking reflects the pantry's current contents and not a previously computed result.
  9. Given I add a recipe's missing ingredients to the shopping list, when I return to « Dinner tonight », then the ranking is unchanged and nothing has been added to the pantry.
  10. Given a recipe with no tags, when I select any tag, then it is absent; when no tag is selected, then it is present.
  11. Given a selected tag that no candidate recipe carries and it is the only selection in its category, when the list renders, then that category yields no matches — the filter narrows, never widens (TASK-016). A second selected tag in the same category that a candidate does carry keeps the category non-empty (OR within a category).
- **Traces:** derives_from (TASK-001, TASK-002, TASK-003, TASK-016) | tested_by (TST-045, TST-046, TST-047, TST-048, TST-065, TST-066) | supersedes (—) | superseded_by (—)

### REQ-003 — Turn a near-miss into a shopping list

- **Feature:** shopping-list
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — built in sprint 2 (TASK-004)
- **Verified in:** sprint 2 (TASK-004)
- **Type:** functional
- **Actor:** the household cook
- **Capability:** push a recommended recipe's missing ingredients onto the shopping list, without creating duplicate rows, with the check state surviving a reload
- **Rationale:** the gap closes at the next shop; a duplicate-ridden list is worse than no list
- **Priority:** Must
- **Acceptance Criteria:**
  1. Given Mapo tofu is recommended with Sichuan pepper missing, when I add its missing ingredients, then exactly 1 row for Sichuan pepper exists.
  2. Given that row exists, when I add the same recipe's missing ingredients again, then still exactly 1 row exists.
  3. Given I check that row, when I reload, then the row is still checked.
- **Traces:** derives_from (TASK-004) | tested_by (TST-049, TST-050, TST-051) | supersedes (—) | superseded_by (—)

### REQ-004 — The recipe library carries complete tags

- **Feature:** recipe-tags
- **Status:** approved
- **Since:** sprint 1
- **Changed:** —
- **Verified in:** sprint 1 (TASK-009 data), asserted against the real seed files by TST-011 and TST-012 (data integrity) and TST-018 (criteria 2–3, through `filterRecipes`/`recommendDinner`) in `recipe-tags.test.ts`
- **Type:** functional
- **Actor:** the household cook
- **Capability:** filter the whole library, not just a prepared subset, because every recipe carries a tag in every category
- **Rationale:** the elicited fear of "invisible, not just unlisted" — a filter that silently hides untagged recipes makes the answer wrong in a way the user cannot see
- **Priority:** Must
- **Semantics:** tag values are drawn **only from the existing 14 tags** (4 categories: cuisine 4, diet 3, time investment 3, meal type 4). No new tag ids are introduced. **Diet is mutually exclusive**: a Vegan recipe appears under Vegan and not under Vegetarian. This preserves the library's existing behaviour; changing it is a separate decision.
- **Acceptance Criteria:**
  1. Given all 53 recipes, when the library is inspected, then each carries at least one tag in each of cuisine, diet, time investment and meal type.
  2. Given a recipe tagged Vegetarian, when I filter Vegetarian, then it appears; given a recipe tagged No restriction, then it does not appear under Vegetarian.
  3. Given a recipe tagged Quick, when `filterRecipes(Quick)` runs, then it returns that recipe, and every recipe the recommendation returns under Quick carries the Quick tag.
  4. Given the tag data, when tag ids are compared against `backup/data/tags.json`, then no id exists that is not one of the 14 known tags.
- **Traces:** derives_from (TASK-009) | tested_by (TST-011, TST-012, TST-018) | supersedes (—) | superseded_by (—)

### REQ-005 — The existing planner and screens keep working

- **Feature:** regression
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — verified in sprint 2 (TASK-006); sprint 3 — criterion 3 extended: adds the no-match-filter case (new behaviour from TASK-016); the unfiltered assertion is unchanged
- **Verified in:** sprint 2 (TASK-006); criterion 3 re-verified in sprint 3 (TASK-016, TST-056).
- **Type:** functional
- **Actor:** the household cook
- **Capability:** keep using the planner, the recipe library and the shopping list exactly as before, while the recommendation is built on their shared code
- **Rationale:** the refactor moves a function that the recipes screen depends on; the card says the existing surface is protected by a regression test, not a rewrite
- **Priority:** Must
- **Acceptance Criteria:**
  1. Given the planner holds a week of slots, when the recommendation code lands, then the same slots and the same recipes are shown.
  2. Given the shopping list holds rows, some checked, when the recommendation code lands, then the same rows and check states remain.
  3. Given the recipes screen with no filter selected, when it renders, then it lists every recipe in the library; given a filter that no recipe matches, then it lists none (amended in sprint 3 — the filter correction changes the filtered view, TASK-016).
- **Traces:** derives_from (TASK-006, TASK-016) | tested_by (TST-054, TST-055, TST-056) | supersedes (—) | superseded_by (—)

### REQ-006 — Restaurants is not reachable from navigation

- **Feature:** navigation
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — verification deferred to a later cycle (TASK-010, DEC-008)
- **Verified in:** a later cycle (TASK-010 deferred by DEC-008)
- **Type:** functional
- **Actor:** the household cook
- **Capability:** not be offered a screen that is out of scope for this slice
- **Rationale:** the card keeps the code but removes the screen from navigation
- **Priority:** Should
- **Acceptance Criteria:**
  1. Given the deployed app, when I navigate, then no control leads to Restaurants.
  2. Given the codebase, when I search for Supabase usage, then no source file imports it and the dependency is absent from `package.json`.
- **Traces:** derives_from (TASK-010) | tested_by (—) | supersedes (—) | superseded_by (—)

### REQ-007 — Restoring a backup is safe and validated

- **Feature:** reliability
- **Status:** approved
- **Since:** sprint 3
- **Changed:** —
- **Type:** functional
- **Actor:** the household cook
- **Capability:** restore the whole store from a backup file, refusing a damaged file instead of loading it
- **Rationale:** restoring is destructive; loading a file whose rows carry the wrong types white-screens the app — and because the bad data is written first, a reload does not recover. A restore must be all-or-nothing and refuse what it cannot load.
- **Priority:** Must
- **Semantics:** validation happens **before** anything is written; a rejected file leaves every table and count untouched. The check guards both the dialog path and a direct `restore()` call; the rescue path catches a storage read failure rather than throwing. **Boundary note:** this touches `local-db` — a targeted defect fix for RVW-022, not the `local-db` rewrite INT-001 forbids; it stands **beside** REQ-104 (write-failure visibility), and does not supersede it.
- **Acceptance Criteria:**
  1. Given a backup file whose rows carry a value of the wrong type, when I choose it, then it is rejected with a visible message written in plain language — no internal table name, no developer term ("type") — and nothing in the store changes.
  2. Given a valid backup file, when I restore it, then every table is replaced with the file's contents and the app reloads correctly.
  3. Given a storage read fails, when the rescue path runs, then it reports "nothing to rescue" rather than throwing.
  4. Given the rejection message is shown, then it is announced to assistive technology (`role="alert"` / `aria-live`) and focus moves to it (RVW-133).
- **Traces:** derives_from (TASK-013, RVW-022, RVW-132, RVW-133) | tested_by (TST-062, TST-063, TST-064) | supersedes (—) | superseded_by (—)

## Non-Functional Requirements

### REQ-101 — Recommendation logic is proven by table-driven tests

- **Feature:** recommendation
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 3 — coverage scope widened from the two new modules to the whole `src/lib` tree; the threshold is enforced by `npm run test:coverage` (TASK-018)
- **Verified in:** sprint 1 (TASK-002); scope widened in sprint 3 (TASK-018)
- **Type:** non-functional
- **Category:** maintainability
- **Metric:** line coverage of the whole pure-logic tree `src/lib/**/*.ts`, excluding only type-only and generated files — each excluded path justified in `test-strategy.md`
- **Target:** ≥ 80% line coverage over `src/lib/**/*.ts`; every exclude is a type-only or generated file, named and justified in `test-strategy.md` (asserted by TST-071); the threshold is enforced by `npm run test:coverage`, part of the four checks; table-driven cases cover every REQ-002 criterion verified in sprint 1 (criteria 5–10)
- **Measurement:** vitest coverage report scoped to `src/lib/**`; the case table is reviewed against REQ-002 criteria 5–10; the coverage command's exit status **and its exclude set** are asserted by TST-071
- **Priority:** Must
- **Traces:** derives_from (TASK-002, TASK-005, TASK-018) | tested_by (TST-001–TST-010, TST-019, TST-067–TST-071) | supersedes (—) | superseded_by (—)

### REQ-102 — Four checks are green on the delivered commit

- **Feature:** engineering
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — checks now run from `Home&Food/` (TASK-019); sprint 3 — CI delivered (TASK-007) and the toolchain advisories cleared (TASK-017)
- **Verified in:** sprint 1 locally (TASK-005); invoked from `Home&Food/` since sprint 2 (TASK-019); green in CI from sprint 3 (TASK-007)
- **Type:** non-functional
- **Category:** maintainability
- **Metric:** the four project checks — typecheck, test, lint, build — plus the count of new `any` types introduced, plus the shipped-advisory count
- **Target:** all four pass **in CI** on the delivered commit, invoked from `Home&Food/` (TASK-007), plus `npm audit --omit=dev --audit-level=moderate` reporting 0 shipped advisories (TASK-017); no new `any` introduced
- **Measurement:** the CI run log (TST-072); the audit exit status (TST-073); the local four-command log as the pre-CI form
- **Priority:** Must
- **Traces:** derives_from (TASK-005, TASK-007, TASK-017) | tested_by (TST-060, TST-061, TST-072, TST-073) | supersedes (—) | superseded_by (—)

### REQ-103 — The static image builds for ARM64 and serves the app

- **Feature:** engineering
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — build context set to `Home&Food/` (DEC-007)
- **Verified in:** sprint 2 (TASK-008)
- **Type:** non-functional
- **Category:** compatibility
- **Metric:** image build result for linux/arm64, and the HTTP status of `/`
- **Target:** `docker build --platform linux/arm64 ./Home&Food` succeeds (the app lives in `Home&Food/`, DEC-007); the running container answers GET / with HTTP 200; no secret is baked into the image
- **Measurement:** the build command, then `curl -I` against the running container; the no-secret check scans the image for env-named files and secret-shaped strings (the literal `.env.local` values are blocked from the agent harness, so the assertion is shape-based — recorded honestly in `test-reports/TCP-006-task-008.md`).
- **Priority:** Must
- **Traces:** derives_from (TASK-008) | tested_by (TST-059) | supersedes (—) | superseded_by (—)

### REQ-104 — A failed save is visible, never silent

- **Feature:** reliability
- **Status:** approved
- **Since:** sprint 1
- **Changed:** sprint 2 — built in sprint 2 (TASK-014)
- **Verified in:** sprint 2 (TASK-014)
- **Type:** non-functional
- **Category:** reliability
- **Metric:** what the user sees when a write to the local store fails (quota exceeded, storage denied, or an unreadable stored payload)
- **Target:** a persistent, visible message appears in the same interaction; the failure is never reported only to the console; the app does not silently lose the user's edit; the rest of the app remains usable
- **Measurement:** a unit test forces the store write to throw and asserts an error state is set; one integration test asserts the message renders; a manual check that filling the storage quota surfaces the message rather than a silent loss
- **Priority:** Must
- **Rationale:** the whole product is `localStorage`; a store that fails silently has no integrity guarantee, and the pantry is the input to every recommendation. Raised as RVW-020 (HIGH) by the design security pass.
- **Traces:** derives_from (RVW-020) | tested_by (TST-057, TST-058) | supersedes (—) | superseded_by (—)

## Retired Requirements

_None yet._

## Traceability Matrix

| Req ID  | Feature        | Since    | Tests | Status | Sprint coverage                    | Superseded by |
|---------|----------------|----------|-------|--------|------------------------------------|---------------|
| REQ-001 | pantry | sprint 1 | TST-052, TST-053 | approved | verified sprint 2 (TASK-006) | — |
| REQ-002 | recommendation | sprint 1 | TST-045–048, 065, 066 | approved | logic 5–10 sprint 1 · UI 1–4 sprint 2 · criterion 11 sprint 3 (TASK-016) | — |
| REQ-003 | shopping-list | sprint 1 | TST-049–051 | approved | verified sprint 2 (TASK-004) | — |
| REQ-004 | recipe-tags | sprint 1 | TST-011, 012, 018 | approved | verified sprint 1 (TASK-009) | — |
| REQ-005 | regression | sprint 1 | TST-054–056 | approved | verified sprint 2 (TASK-006) · criterion 3 amended sprint 3 (TASK-016) | — |
| REQ-006 | navigation | sprint 1 | — (deferred) | approved | deferred to a later cycle (TASK-010) | — |
| REQ-007 | reliability | sprint 3 | TST-062–064 | approved | sprint 3 (TASK-013) | — |
| REQ-101 | recommendation | sprint 1 | TST-001–010, 019, 067–071 | approved | verified sprint 1 (TASK-002) · scope widened sprint 3 (TASK-018) | — |
| REQ-102 | engineering | sprint 1 | TST-060, 061, 072, 073 | approved | local from Home&Food/ sprint 2 (TASK-019) · CI green sprint 3 (TASK-007/017) | — |
| REQ-103 | engineering | sprint 1 | TST-059 (manual) | approved | verified sprint 2 (TASK-008, context Home&Food/ DEC-007) | — |
| REQ-104 | reliability | sprint 1 | TST-057, TST-058 | approved | verified sprint 2 (TASK-014) | — |

## Quality Coverage Matrix

_Results of the ISO 25010-inspired quality assurance checklist (Step 7 of `/gse:reqs`)._

| Quality Dimension | Covered? | Requirements | Gaps / Deferred |
|-------------------|----------|--------------|-----------------|
| Performance       | Partial  | REQ-002 (5–10), REQ-101 | No timing target. Tripwire agreed: REQ-002 returns under 50 ms for 53 recipes in a unit test. Formal NFR deferred — the data set is fixed and browser-local. |
| Security          | Yes      | REQ-103, REQ-102 | No auth by design (INT-001). No secret in the image is asserted; the delivered tree carries no shipped dependency advisory (`npm audit --omit=dev --audit-level=moderate` = 0, TASK-017). |
| Reliability       | Yes      | REQ-002 (7–9), REQ-003 (3), REQ-104, REQ-007 | Freshness and persistence asserted; no availability target — local-first, no server. **RVW-020 (HIGH)** promoted to REQ-104: a failed store write must be visible, never console-only. Backup-restore validation promoted to REQ-007 in sprint 3 (TASK-013, RVW-022). |
| Usability         | Yes      | REQ-002 (2), REQ-007 | Empty state is explicit, not silent; a rejected restore is explained in plain language and announced to assistive tech (RVW-132/133). |
| Maintainability   | Yes      | REQ-101, REQ-102 | Coverage target (now over `src/lib/**`) and the four checks in CI are both measurable. |
| Accessibility     | Partial  | REQ-002 (2)  | Full WCAG target still deferred (pool TASK-012); one live-region inconsistency fixed in TASK-016 (RVW-136). |
| Compatibility     | Yes      | REQ-103      | ARM64 build target stated. Browser matrix deferred. |

## Open Questions

_Only `status: pending` questions are carried. None pending — OQ-001 (scope of tagging) and OQ-002 (ranking tie-break) were resolved in sprint 1; see `docs/intent.md`._
