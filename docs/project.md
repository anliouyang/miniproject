# KitchenMate — a household cook sees what dinner she can cook tonight from the pantry she already has

*Final v8 — 10 December 2026. Frozen for the sprint. Recommendation + quality is the spine; no login in this slice (one shared household login is the first backlog item); keep Recipes, Pantry, Planner and Shopping List; hide Restaurants; deploy the static app with nginx on ARM64 / 512 MB; « Dinner tonight » sits at the top of the Planner page, shows 10 recipes when at least 10 match and every match otherwise, and is filterable by tags; all 53 recipes stay in the library; tags are completed manually, starting with the demo recipes, so the filter must work with partial data.*

*Frozen decisions: keep all 53 recipes in the library; compact row of 10 recommendations (or every match if fewer than 10); OR within a tag category and AND across categories; untagged recipes only under « All »; an empty filter combination shows an explicit empty state; tag the 8–12 demo recipes first; ranking by missing count, zero first, ties alphabetical; when nothing is cookable show the closest 10 (or all if fewer); 80% line coverage on the new pure modules.*

## User

One user: the cook in a household who plans weeknight dinners, shops once a week, and keeps the pantry on the household’s kitchen device. The other members eat the result; they are not separate users in this slice.

## Problem

At 6 pm she cannot tell which saved recipes she can cook from what is already at home. The pantry only subtracts items from the shopping list; it does not answer « what can we cook tonight? ». She opens recipes one by one, buys duplicates, or orders out.

## Requirements

- **Keep a pantry by name.** Add and remove items; adding the same name twice keeps one row; the list survives a reload. Example: add silken tofu, white rice, spring onions, chili; add silken tofu again → 4 items, not 5; reload → the same 4 items.
- **Recommend dinner from the pantry, narrowed by tags.** Rank the filtered recipes by the number of missing ingredients; show 10 when at least 10 pass the filters, otherwise every matching recipe; include the missing names; a recipe with zero missing comes first; ties are alphabetical. Filters reuse the recipe library’s `FilterBar`: cuisine, diet, time investment and meal type; multi-select; any selected tag within a category, all selected categories; « All » by default. Matching uses the app’s existing canonical names (`pantryKey` / `canonicalName`), so plurals and synonyms such as « scallions » / « spring onions » match. Example: with silken tofu, spring onions, doubanjiang, white rice and onion in the pantry, no filter shows 10 recipes and Mapo tofu (missing 1) comes before ratatouille (missing 3); select Vegetarian + Quick → only Pesto Pasta and Zesty Garlic & Herb Linguine; add Chinese to those two filters → 0 recipes and an explicit empty state; with Sichuan pepper added, Mapo tofu shows « can cook now »; if 12 recipes pass the filters, only the 10 with the fewest missing are listed; if 7 pass, all 7 are listed.
- **Turn a near-miss into a shopping list.** A recommended recipe with missing ingredients shows their names; one action adds them to the shopping list; adding the same recipe again does not duplicate rows; checking an item and reloading keeps the check. Example: Mapo tofu missing « Sichuan pepper »; add it → 1 row; add again → still 1 row; check it; reload → still checked.
- **Ship with evidence.** `npm run typecheck`, `npm test`, `npm run lint` and `npm run build` pass in CI on the delivered commit; the matching/ranking logic has table-driven tests; one named refactor has tests before and after; the Docker image builds for `linux/arm64` and `/` returns HTTP 200. Example: the `demo` tag’s CI run is green; a changed ranking rule makes a test fail; `docker build --platform linux/arm64 .` succeeds; opening the deployed `/` shows the app.

*Data check: all 53 recipes stay in the library. Tags are incomplete today — only 13 of 53 seed recipes have a meal-type tag (11 “Lunch / Dinner”, 1 “Breakfast”, 4 “Picnic”, 2 “Bento”); 40 have none, and the other tag categories are also incomplete. The recommendation therefore defaults to all recipes. Filters only narrow the visible set: an untagged recipe appears under « All » but never under a tag it does not have; an empty combination shows an explicit empty state. Tagging is manual data work: tag the 8–12 recipes used in the demo first; the rest after delivery, not before.*

## Out of scope

Backlog, not bin:

- **Household access — decided out of this slice:** no login, no six accounts, no server sessions, no shared data across devices. First backlog item for the next sprint: one shared household login; a real login needs a server and a data-layer refactor.
- **Restaurants:** leave the screen out of the deployed navigation; keep the code and do not spend time on it.
- Rewriting the whole `local-db` layer into an HTTP API. Only the pantry/recommendation domain is refactored.
- New work on the planner, recipe editing, photos or translations; they must keep working, but they are not the demo.
- AI recommendation, nutrition, allergies, dietary rules, substitutions, or explanations beyond the missing count.
- Bulk tagging all 53 recipes before the demo; tag only the 8–12 recipes used in the demo. The existing recipe form is enough; no new tag-editing UI. A guaranteed dinner-only list is backlog until the tags are complete.
- Multi-household support, invitations, roles, password reset, OAuth, email.
- Real-time sync, conflict resolution, offline/PWA, data migration from an existing browser.
- Visual redesign, manual shopping-list items, categories, export, auto-stocking the pantry.

## Open questions

None before the sprint. The card is frozen; a new idea goes to the backlog, not into this sprint. Questions that can wait for the retrospective: whether the tag data is complete enough for the filters to be useful, and whether the ranking needs a tie-break beyond alphabetical.

## Technology

React 19 + TypeScript + Vite, staying local-first: all state in `localStorage`, no Supabase, no API key, no server database, no `/data`. Build once into static `dist` and serve it with `nginx:alpine` (ARM64) in one container on port 80. This fits `deploy-target.md`: one container, 512 MB, one HTTP port, `/` answers 200, no secret.

Baseline: the app has no automated tests, lint or CI, and its deployment has not been proven on the course server. That is the engineering problem this card addresses; it is not the cook’s problem.

Quality work: extract pantry matching, missing-count and ranking into pure functions under `src/lib`; reuse the existing `FilterBar` and `filterRecipes` semantics instead of a second filter engine; the recommendation composes filter → missing count → sort. Add Vitest + Testing Library tests; add ESLint; add a GitHub Actions workflow running typecheck, test, lint and build; add a multi-stage Dockerfile. The existing planner and shopping-list behaviour is protected by a small regression test, not by a rewrite.

**Quality bar (the real focus):** the pure logic has table-driven tests; the recommendation UI has one integration test covering a filter change and the empty state; `typecheck`, `test`, `lint` and `build` are green in CI; no new `any`; one named refactor with tests before and after. The static runtime is tiny; the Vite build is the only memory risk, so if it fails under 512 MB, build `dist` locally and serve it with nginx.

## Demo

6 minutes, one path — no tour of every screen:

1. 0:00 — the 6 pm problem: 53 recipes, a pantry, and no answer to « what can we cook? ».
2. 0:30 — open the deployed address; show the Planner (the week’s slots) and the pantry.
3. 1:00 — add silken tofu, spring onions, doubanjiang, white rice and onion; open « Dinner tonight » at the top of the Planner: 10 recipes (or every match if fewer), Mapo tofu first, missing 1 (Sichuan pepper), ratatouille missing 3.
4. 1:30 — tap « Vegetarian »: the list narrows to recipes that carry the tag; clear it and the full list returns. This is the filter working with partial tags, not a finished taxonomy.
5. 2:30 — open Mapo tofu from the section; « Add missing » → shopping list; check the pepper.
6. 3:30 — reload: the check and the list persist; the Planner still shows the same week and the same recommendation after the refactor.
7. 4:30 — `npm test` and the CI run green; show the pure recommendation test and one refactor before/after; one GSE-One moment: the Gate where I cut accounts and restaurants, or a review finding about duplicate pantry rows.
8. 5:30 — one lesson: « the feature is a ranking, not a model; the quality is in the tests ».
9. 6:00 — questions.

## Milestones

- **Day 4 — Fri 4 Dec (framing) / Sun 6 Dec (freeze):** card frozen; the trainer’s « green » or « reduce » is the next checkpoint before the day-5 plan.
- **Day 5 — Thu 10 Dec:** plan and requirements validated between 15:15 and 16:15; Sprint 1 (pure pantry/recommendation functions, tests, « Dinner tonight » section, filter UI, tag the 8–12 demo recipes, walking-skeleton deploy) delivered at 16:15; day saved at 16:30.
- **Day 6 — Fri 11 Dec:** Sprint 2 (missing ingredients → shopping list, check-off, persistence, lint/CI, Docker deploy) by 11:00; 11:00–11:30 README, empty-shell hunt and final deploy; 11:30 deliver and tag `demo`; 12:00 freeze; 14:00 gallery demo.
- **Cut order if a sprint slips:** recommendation + quality → recommendation only → static deploy of the existing app with the feature behind a flag. Accounts are never the fallback; they are the next sprint.
