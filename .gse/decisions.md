# Decision Journal

<!-- Append DEC-NNN entries below. Gate/Inform: full format. Auto-tier: logged in decisions-auto.log. -->
<!-- Target: .gse/decisions.md -->
<!-- This is the AUTHORITATIVE format — spec §11 and activities reference this template. -->

<!-- Begin DEC entries below this line. Entries are appended chronologically. -->

### DEC-001 — Adopt KitchenMate rather than restart or plan blind

- **Sprint:** null
- **Type:** scope-shaping
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:go
- **Branch:** docs/project-card
- **Decision:** Adopt the existing KitchenMate codebase into GSE-One, committing the untracked application as a sprint 0 baseline before initialising state.
- **Context:** The project had real source code (74 TypeScript/TSX files, React 19 + Vite) and a frozen project card, but no GSE state (`.gse/` held only the install `registry`). The entire application was untracked in git, so any cleanup or branch operation could have destroyed it.
- **Options considered:** (1) Adopt + commit the app first; (2) Adopt but leave git untouched; (3) Skip adoption and go straight to planning from the project card; (4) Discuss.
- **Chosen:** Adopt + commit the app first.
- **Rationale:** Adoption preserves the existing code and the frozen card as the requirements source, while the commit removes a real data-loss risk. Skipping adoption would forfeit traceability, sprint tracking and the lifecycle guardrails the card itself depends on.
- **Reversibility:** Low cost
- **Review trigger:** If the sprint 0 baseline turns out to include unwanted artefacts (build output, duplicates), amend the baseline commit before sprint 1 starts.
- **Traces:**
  - derives_from: []
  - impacts: [TASK-001]
- **Status:** accepted
- **Decided by:** user

### DEC-002 — Git strategy: branch-only instead of worktree

- **Sprint:** null
- **Type:** architectural
- **Tier:** Inform
- **Date:** 2026-12-10
- **Activity:** /gse:go (adopt)
- **Decision:** `git.strategy: branch-only` — one feature branch per task, no separate worktree directories.
- **Context:** Full mode defaults to `worktree`, which materialises hidden `.worktrees/` directories. The user is solo with a two-day delivery window; an opaque second working copy adds explanation cost and a real risk of editing the wrong copy.
- **Options considered:** not applicable (Inform tier)
- **Rationale:** Branch-only gives the same isolation on a named branch with a single visible working directory. The switch is one config field if the isolation proves insufficient.
- **Reversibility:** Low cost
- **Review trigger:** Revisit if two tasks genuinely need to be open at once.
- **Traces:**
  - impacts: []
- **Status:** accepted
- **Decided by:** agent

### DEC-003 — Bulk-tag all 53 recipes before building, overriding the frozen card

- **Sprint:** 1
- **Type:** scope-shaping
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:plan --strategic
- **Decision:** Tag all 53 recipes across cuisine, diet, time investment and meal type before starting the recommendation work, instead of the card's rule of tagging only the 8–12 demo recipes.
- **Context:** OQ-001 asked whether the tag data was complete enough for filters to be useful beyond the demo. Measured coverage: cuisine 48/53, diet 13/53, time investment 13/53, meal type 13/53 — roughly 125 tag assignments outstanding across 40 recipes. The frozen card (INT-001) explicitly places bulk tagging out of scope: "tag only the 8–12 recipes used in the demo… the rest after delivery, not before."
- **Options considered:** (1) Resolve as the card froze it — default to all recipes, tag only the demo set (1 point); (2) bulk-tag all 53 first (+2 points, overrides the frozen card); (3) keep the question open until the retrospective. Option (2) was confirmed a second time after the cost was quantified at 125 decisions and after being told it buys nothing for the demo.
- **Chosen:** Bulk-tag all 53 (option 2).
- **Excluded alternative:** Tagging only the demo recipes would have honoured the frozen card and preserved two must-tasks in sprint 1. Excluded because the user judged complete tag data to be worth more than the sprint capacity, and chose it twice with the cost known.
- **Rationale:** Partial tags make the filters look unreliable outside the demo path. The user prefers a product whose filters are honest everywhere over a demo that works only on prepared data.
- **Consequence horizon:**
  - **Now:** TASK-009 rises from 1 to 3 points. Sprint 1 becomes exactly 10/10 points. Two must-tasks (CI, Docker) move to sprint 2.
  - **3 months:** filters behave consistently on every recipe; no "why is this missing?" surprises.
  - **1 year:** the taxonomy is complete and stable, and the post-delivery backlog item for tagging no longer exists.
- **Reversibility:** Medium cost — tag assignments can be revised, but the sprint time is spent.
- **Review trigger:** If sprint 2 cannot fit CI and Docker alongside the recommendation UI, reopen this decision at /gse:plan --tactical.
- **Traces:**
  - derives_from: [OQ-001]
  - impacts: [TASK-009, TASK-007, TASK-008]
- **Status:** accepted
- **Decided by:** user

### DEC-004 — The diet category is mutually exclusive; Vegan is not counted as Vegetarian

- **Sprint:** 1
- **Type:** behavioral
- **Tier:** Inform
- **Date:** 2026-12-10
- **Activity:** /gse:reqs
- **Decision:** Keep the library's existing filter semantics for diet: a recipe tagged Vegan appears under Vegan and not under Vegetarian. The three diet tags are mutually exclusive.
- **Context:** The requirements-analyst (RVW-012) observed that "Vegetarian" today matches only the Vegetarian tag id, so vegan dishes never appear under it. At 13 tagged recipes nobody notices; once all 53 are tagged (DEC-003) the demo's Vegetarian filter visibly omits vegan food. The card does not specify the intended behaviour.
- **Options considered:** not applicable (Inform tier) — the alternative (Vegetarian ⊇ Vegan) would change existing filter behaviour beyond the sprint's scope.
- **Rationale:** Reusing the existing, tested filter semantics keeps TASK-001 a pure extraction with no behaviour change. Widening the diet relationship is a product decision that deserves its own requirement, not a silent edit inside a refactor.
- **Reversibility:** Low cost — the rule lives in the filter function and its test table.
- **Review trigger:** If the demo or the trainer exposes the omission as a defect, open a REQ for diet implication and change it deliberately.
- **Traces:**
  - derives_from: [REQ-004]
  - impacts: [TASK-001, TASK-009]
- **Status:** accepted
- **Decided by:** agent
### DEC-005 — Sprint-1 feature branches were stacked, not forked from integration

- **Sprint:** 1
- **Type:** methodology-deviation
- **Tier:** Inform
- **Date:** 2026-12-10
- **Activity:** /gse:produce
- **Decision:** The four sprint-1 branches were created one after another (`chore/tag-recipe-library` → `chore/test-lint-baseline` → `feat/extract-filter-recipes` → `feat/ranking-pure-functions`), so each contains its predecessors. They were merged into `gse/sprint-01/integration` as a single fast-forward rather than four independent merges.
- **Context:** P12 prescribes one feature branch per task forked independently. The tasks were executed sequentially in one working tree and each checkout carried the previous task's commits; TASK-002 was even committed first onto TASK-001's branch and corrected afterwards (`git branch -f` on the extract branch, a new branch for the ranking work).
- **Options considered:** not applicable (Inform tier) — the alternative was rewriting four branches and force-moving refs on work that had already been verified green.
- **Rationale:** Rewriting history to satisfy a naming and topology convention, at 15:30 on a delivery day, would have risked the one thing that was working. The deviation is recorded rather than hidden: the branch names still map one-to-one to tasks, and the commits are individually traceable.
- **Reversibility:** Low cost — the topology is cosmetic; the commits are not.
- **Review trigger:** If a mid-sprint rollback of a single task is ever needed, stacking makes it harder — then this decision was the wrong call.
- **Traces:**
  - derives_from: [TASK-001, TASK-002, TASK-005, TASK-009]
  - impacts: []
- **Status:** accepted
- **Decided by:** agent

### DEC-006 — Advisor ticket #1 accepted: « Dinner tonight » becomes the next sprint

- **Sprint:** 2
- **Type:** scope-shaping
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:plan --strategic
- **Branch:** gse/sprint-02/integration
- **Decision:** Accept external advisor ticket #1 into sprint 2: because the recommendation engine built in sprint 1 has no visible screen, the « Dinner tonight » section (TASK-003) is the next sprint's first deliverable.
- **Context:** Advisor ticket #1 (nicolasguelfi) observed that « Dinner tonight » is tested but appears on no page. `missingIngredients` and `recommendDinner` shipped in sprint 1 with table-driven tests; the UI that renders them is TASK-003, still in the pool.
- **Options considered:** (1) Accept into this sprint; (2) keep in the pool; (3) decline.
- **Chosen:** Accept into this sprint.
- **Rationale:** The demo's spine is the visible recommendation; the engine is worthless to the cook until it renders. TASK-003 already carries REQ-002's UI criteria.
- **Reversibility:** Low cost
- **Review trigger:** If sprint 2 is cut to a very small budget, the UI must be the item that survives.
- **Traces:**
  - derives_from: [GAP-03]
  - impacts: [TASK-003]
- **Status:** accepted
- **Decided by:** user

### DEC-007 — Advisor ticket #3 accepted: the container's build context is the app directory

- **Sprint:** 2
- **Type:** architectural
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:plan --strategic
- **Branch:** gse/sprint-02/integration
- **Decision:** Accept advisor ticket #3: the Dockerfile is placed in `Home&Food/` and the image is built with `Home&Food/` as its context (not the repository root), so the build finds the Vite manifest.
- **Context:** The app lives in `Home&Food/` (package.json, src, vite.config.ts); the repository root has no manifest. TASK-008 (the container task) and the sprint-1 config ignored this — the dependency audit silently no-opped for the same reason (TASK-019).
- **Options considered:** (1) Accept into this sprint; (2) keep in the pool; (3) decline.
- **Chosen:** Accept into this sprint.
- **Rationale:** Without a stated context, the container build would fail or produce an empty image; the advisor named the exact ambiguity. It pins TASK-008 and reinforces TASK-019.
- **Reversibility:** Low cost
- **Review trigger:** If the app is later moved to the repository root, revert the context.
- **Traces:**
  - derives_from: [GAP-08, GAP-11]
  - impacts: [TASK-008, TASK-019]
- **Status:** accepted
- **Decided by:** user

### DEC-008 — Sprint-2 budget raised to 12 points; the six Must tasks selected

- **Sprint:** 2
- **Type:** scope-shaping
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:plan --strategic
- **Branch:** gse/sprint-02/integration
- **Decision:** Raise `complexity.budget_per_sprint` from 10 to 12 for sprint 2 and select the six Must tasks — TASK-019 (1) + TASK-003 (3) + TASK-004 (2) + TASK-006 (2) + TASK-008 (2) + TASK-014 (2) = 12 points. Defer CI (TASK-007) and every should/could item to a later cycle.
- **Context:** Sprint 2's Must subset totals 12 points against a 10-point budget; the frozen card (docs/project.md, day-6 milestone) also schedules roughly 12 (shopping-list action, check-off, persistence, lint/CI, Docker). External advisor ticket #2 states "the course sprint is 3 points." The three sources disagree.
- **Options considered:** (1) Raise the cap to 12 and take the card's scope; (2) keep 10 and trim two points; (3) adopt the advisor's 3-point cycle.
- **Chosen:** Raise to 12 and select the six Must tasks (Selection B).
- **Excluded alternative:** The advisor's 3-point cycle was excluded: the six-minute demo path (recommendation UI → add-missing → shopping list → reload persistence → deploy) cannot fit in 3 points, and the frozen card — a project-specific governing artefact — schedules ~12. The 3-point figure is treated as a scoping-convention mismatch (Moderate confidence), not a target.
- **Rationale:** Selection B leaves no Must requirement unbuilt. TASK-014 (REQ-104, an unbuilt Must raised from a review finding) is included rather than deferred; CI is the automation of checks already executed locally in sprint 1.
- **Consequence horizon:**
  - **Now:** sprint 2 = 12/12 points; TASK-019 must run first or the CI/pre-merge checks go green on nothing. CI (TASK-007 / REQ-102's automated form) deferred — DELIVER may flag REQ-102.
  - **3 months:** the demo feature set (visible screen + shopping list + ARM64 deploy) is complete; CI and the should/could backlog (16 points) remain for the next cycle.
  - **1 year:** budget changes are cheap config edits; the deferred items are all still tracked in the pool.
- **Reversibility:** Medium cost — the config field is trivially reversible, but a sprint's time is spent.
- **Review trigger:** If "3 points per course sprint" turns out to be a hard course rule, revisit this with the trainer before sprint 3.
- **Traces:**
  - derives_from: [GAP-03, GAP-04, GAP-06, GAP-08, GAP-11]
  - impacts: [TASK-003, TASK-004, TASK-006, TASK-008, TASK-014, TASK-019, TASK-007]
- **Status:** accepted
- **Decided by:** user

### DEC-009 — The shopping list is keyed by the ingredient's canonical name

- **Sprint:** 2
- **Type:** data-model
- **Tier:** Gate
- **Date:** 2026-12-10
- **Activity:** /gse:design
- **Branch:** gse/sprint-02/integration
- **Decision:** `shopping_list_items` gains a unique key on `pantryKey(name_en)`; adding a recipe's missing ingredients upserts one row per ingredient globally, mirroring the pantry's `idx_pantry_items_name_lower`.
- **Context:** REQ-003 requires "adding the same recipe again does not duplicate rows". The table had no uniqueness index, so the guarantee could not rest on a constraint. `decisions.always_gate` includes `data-model`.
- **Options considered:** (A) one row per ingredient, globally (unique canonical key); (B) one row per recipe + ingredient; (C) check-before-insert with no index.
- **Chosen:** Option A.
- **Excluded alternative:** Option B would list the same ingredient once per recipe that needs it — no buying benefit, and rows multiply as recipes accumulate. Option C leaves the guarantee to application discipline, so a rapid double-press can still duplicate.
- **Rationale:** the shopping list is a buy-list — an ingredient is bought once. Global canonical-key identity mirrors the pantry, keeps one dedupe semantics, and makes idempotence a property of the write rather than of a read-then-write check.
- **Consequence horizon:**
  - **Now:** TASK-004 upserts on the canonical key; the idempotence tests become constraint-backed.
  - **3 months:** later recipes needing an already-listed ingredient add nothing; the list stays a true buy-list.
  - **1 year:** the schema carries the invariant; no per-call policing.
- **Reversibility:** Medium cost — a key change touches the store's migration, but the write path is small.
- **Review trigger:** if the list ever needs per-recipe provenance (which recipe asked for an ingredient), revisit.
- **Traces:**
  - derives_from: [REQ-003]
  - impacts: [DES-005, TASK-004]
- **Refined by:** RVW-085 (design security pass) — the identity is stored as `shopping_list_items.item_key` with a unique index and a backfill migration; the auto-regeneration path is moved onto the same key.
- **Status:** accepted
- **Decided by:** user

### DEC-010 — Review must audit every "verified" label against a covering test

- **Sprint:** 2
- **Type:** methodology-deviation
- **Tier:** Gate
- **Date:** 2026-12-11
- **Activity:** /gse:review
- **Branch:** gse/sprint-02/integration
- **Decision:** Add a standing review step — *for every `Verified in:` label and every DEC/DES claim, name the test or evidence that makes it true; if none exists, downgrade the label.*
- **Context:** the cycle-2 review (six perspectives + devil's advocate, RVW-104) found that three governing claims were false, not merely under-tested: REQ-001 "verified in sprint 2" (no pantry test — RVW-089), DEC-009/DES-005 "one identity governs the table" (manual write paths bypassed `item_key` — RVW-090), and REQ-005 "verified" with criterion 3 unwritten (RVW-093). The six perspectives caught the missing tests but trusted the labels; only the devil's advocate reframed the labels themselves as the defect.
- **Options considered:** (1) add the audit as a standing review step; (2) rely on the deterministic TST-coverage check alone; (3) leave it to the devil's advocate.
- **Chosen:** Option 1 (plus the deterministic check, option 2).
- **Excluded alternative:** relying on the TST-coverage check alone (option 2) catches a declared-but-unwritten TST, but not a label with *no* declared TST at all (REQ-001's case) nor a design claim contradicted by code (RVW-090).
- **Rationale:** "green" is not the same as "the claims made about green are true"; the review must verify the artefact's own assertions against the code, not only the code against the tests.
- **Consequence horizon:**
  - **Now:** the fix pass implemented the missing tests (TST-052/053, TST-056) and made the manual write paths honour `item_key`.
  - **3 months:** false "verified" labels are caught at review rather than at the next audit.
  - **1 year:** the traceability chain stays trustworthy because each link is checked, not assumed.
- **Reversibility:** Low cost — a review-checklist addition.
- **Review trigger:** if the audit step produces no findings across two sprints, consider folding it into the deterministic checks.
- **Traces:**
  - derives_from: [RVW-104, RVW-089, RVW-090, RVW-093]
  - impacts: []
- **Status:** accepted
- **Decided by:** agent
