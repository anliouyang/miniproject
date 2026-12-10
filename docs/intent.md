---
id: INT-001
artefact_type: intent
title: "KitchenMate — Project Intent"
sprint: 0
status: approved
created: "2026-12-10"
author: pair
traces:
  derives_from: []
---

# KitchenMate — Project Intent

> Source: `docs/project.md` — frozen project card v8, 10 December 2026. This intent
> restates the card for GSE-One traceability; the card remains the authoritative
> statement of the sprint slice — except where a recorded decision overrides it.
> Currently: DEC-003 (bulk tagging all 53 recipes) overrides the card's demo-only
> tagging rule. No new elicitation was performed at adoption.

## Description (verbatim user statement)

> "KitchenMate — a household cook sees what dinner she can cook tonight from the
> pantry she already has."
>
> "At 6 pm she cannot tell which saved recipes she can cook from what is already
> at home. The pantry only subtracts items from the shopping list; it does not
> answer « what can we cook tonight? ». She opens recipes one by one, buys
> duplicates, or orders out."

## Reformulated understanding

- **The gap is an answer, not a screen.** The app already stores recipes, a pantry
  and a shopping list. What is missing is the single question « what can we cook
  tonight? » answered from the pantry she already has.
- **The answer is a ranking, not a model.** Recipes are filtered by the library's
  existing tags, ranked by how many ingredients are missing, and the closest ones
  become dinner suggestions — a recipe with nothing missing comes first.
- **A near miss becomes a purchase.** The missing ingredients are named, and one
  action pushes them onto the shopping list so the gap closes at the next shop.
- **The feature must be trustworthy, so the engineering is the deliverable.** Pure
  matching/ranking functions, table-driven tests, a named refactor with tests
  before and after, lint, CI on four checks, and a proven static deploy.
- **Keep the household's existing surface working.** Planner, recipes, pantry and
  shopping list keep working; Restaurants is hidden from navigation but not deleted.

## Users

One user: the cook in a household who plans weeknight dinners, shops once a week,
and keeps the pantry on the household's kitchen device. Other household members
eat the result; they are not separate users in this slice.

## Boundaries (explicit out-of-scope)

- **No login, no accounts, no server sessions, no shared data across devices.** One
  shared household login is the first backlog item for a later sprint; a real login
  needs a server and a data-layer refactor.
- **Restaurants** is not in the deployed navigation; the code is kept, not invested in.
- No rewrite of the `local-db` layer into an HTTP API — only the pantry and
  recommendation domain is refactored.
- No new work on the planner, recipe editing, photos or translations. They must
  keep working; they are not the demo.
- No AI recommendation, nutrition, allergies, dietary rules, substitutions or
  explanations beyond the missing count.
- No bulk tagging of all 53 recipes before the demo — only the 8–12 demo recipes.
  **Overridden by DEC-003** (2026-12-10): the user chose to tag all 53 across all four
  categories before building. This project now requires complete tag data. See
  `.gse/decisions.md` → DEC-003 and `docs/sprints/sprint-01/reqs.md` → REQ-004.
- No multi-household support, invitations, roles, password reset, OAuth or email.
- No real-time sync, conflict resolution, offline/PWA or data migration.
- No visual redesign, manual shopping-list items, categories, export or auto-stocking.

## Open Questions

None before the sprint — the card is frozen; a new idea goes to the backlog, not
into this sprint. Two questions are deferred to the retrospective and are recorded
here so they are not lost:

- **OQ-001** — Is the tag data complete enough for the filters to be useful beyond
  the demo?
  - resolves_in: PLAN
  - impact: scope-shaping
  - status: resolved
  - raised_at: INT-001
  - resolved_at: "2026-12-10"
  - resolved_in: PLAN
  - answer: "No, and it will not be left incomplete: the user chose to tag all 53 recipes across all four categories (125 tag assignments) before building, explicitly overriding the frozen card's rule that bulk tagging is backlog-until-complete. Consequence: TASK-009 rises from 1 to 3 points, and two must-tasks move from sprint 1 to sprint 2."
  - answered_by: user
  - confidence: Verified
  - traces: [DEC-003, TASK-009]

- **OQ-002** — Does the ranking need a tie-break beyond alphabetical?
  - resolves_in: REQS
  - impact: behavioral
  - status: resolved
  - raised_at: INT-001
  - resolved_at: "2026-12-10"
  - resolved_in: REQS
  - answer: "No. Zero-missing first, then alphabetical, and nothing further. Alphabetical is deterministic and predictable; a secondary tie-break (fewer total ingredients, then id) would add test surface with no user-visible benefit at 53 recipes. Encoded as REQ-002 acceptance criterion 6."
  - answered_by: user
  - confidence: Verified
  - traces: [REQ-002]