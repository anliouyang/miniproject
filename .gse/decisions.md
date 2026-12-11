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

### DEC-011 — Advisor ticket #2 declined literally; its spirit adopted for sprint-3 sizing

- **Sprint:** 3
- **Type:** external-advice
- **Tier:** Gate
- **Date:** 2026-12-11
- **Activity:** /gse:plan --strategic (Step 0.4)
- **Branch:** main
- **Decision:** Do not adopt the advisor's literal 3-point sprint budget; keep the project budget at 12 points (`config.yaml complexity.budget_per_sprint: 12`). Adopt the advisor's *spirit* — smaller, self-contained increments — by planning sprint 3 at ~10 Must points and holding ~2 points of the cap for review/fix churn.
- **Context:** external advisor ticket #2 ("Sprint 1 used 10 points; the course sprint is 3 points, and 27 points wait in the pool") resurfaced at sprint-3 opening, unlinked to any backlog item and still open on GitHub. Its literal proposal had already been weighed in DEC-008 (option 3, excluded). Independently, the coach's sprint-promotion retrospective (axes 3/4/8) observed that both sprints landed at exactly 100% of budget while hiding unplanned rework (sprint-1's ranking defect; sprint-2's 17 late HIGH+MEDIUM fixes), and recommended planning ~10 Must points with ~2 reserved.
- **Options considered:** (1) decline the literal 3-point rule, adopt its spirit at ~10 pts (recommended); (2) change the budget to 3 points and follow the course convention literally; (3) keep the ticket in the pool, budget unchanged.
- **Chosen:** Option 1.
- **Excluded alternative:** the literal 3-point cycle (option 2) — the six-minute graded demo path (recommendation screen → add-missing → shopping list → reload persistence → CI → container) cannot fit in 3 points; the 3-point figure is a course scoping convention (Moderate confidence), not a project target. Already excluded in DEC-008.
- **Rationale:** reconciles three signals — the advisor's cadence instinct, the coach's reserve-for-churn advice, and the project's actual demo-path size — instead of trading one off against the other.
- **Consequence horizon:**
  - **Now:** sprint 3 is sized at ~10 points against the 12-point cap; the advisor ticket is closed with this reason.
  - **3 months:** if the ~2-point reserve absorbs review/fix consistently, the budget starts constraining again (its intended role); if not, revisit sizing.
  - **1 year:** the advisor's "small increments, `main` stays demoable" principle is honoured without distorting project scope.
- **Reversibility:** High — a budget change is a one-line config edit.
- **Review trigger:** if sprint 3 again consumes >100% of its planned Must points, the sizing convention itself (not the cap) is the thing to change.
- **Traces:**
  - derives_from: [INT-001]
  - impacts: [PLN-003]
- **Status:** accepted
- **Decided by:** user

### DEC-012 — Filter constraints derive from the tag catalogue, not the candidate list

- **Sprint:** 3
- **Type:** architectural
- **Tier:** Gate
- **Date:** 2026-12-11
- **Activity:** /gse:design
- **Branch:** gse/sprint-03/integration
- **Decision:** `filterRecipes` builds its per-category constraint groups from the **tag catalogue** (every selected tag id, with its category), not from the tags present on the candidate recipes; the duplicate filter inside `components/planner/RecipePicker.tsx` is deleted in favour of the shared `lib/recipe-filter`.
- **Context:** the current implementation collects `selectedByCat` by walking the candidate recipes, so a selected tag that no candidate carries contributes no constraint and the result is wider than requested (RVW-043/048/049/050). The same bug exists in a second, private copy inside `RecipePicker.tsx`.
- **Options considered:** (A) pass a tag→category lookup from the catalogue into `filterRecipes` and delete the duplicate; (B) fix both copies in place without changing the signature; (C) fix `lib` only and leave `RecipePicker` as-is.
- **Chosen:** Option A.
- **Excluded alternative:** Option B — it fixes today's symptom but keeps two engines to keep in sync, which is the exact duplication DES-001 set out to remove; the next divergence would be silent.
- **Rationale:** one filter engine, driven by the same tag catalogue the FilterBar already reads, makes "every selected tag contributes a constraint" a property of the data rather than of the candidate set.
- **Consequence horizon:**
  - **Now:** the signature gains a tag→category input; 3 call sites updated (RecipesPage, recommendation, RecipePicker) and the duplicate removed; TST-065/TST-066 pin the catalogue-derived behaviour.
  - **3 months:** one filter to reason about and one place to change; the "second engine" drift RVW-043 warned about cannot recur.
  - **1 year:** the recommendation and the library stay consistent by construction, not by discipline.
- **Reversibility:** Medium cost — the signature change touches 3 call sites plus tests.
- **Review trigger:** if a caller needs filter behaviour the catalogue cannot express (e.g. a catalogue-independent selection), revisit.
- **Traces:**
  - derives_from: [REQ-002, RVW-043, RVW-048, RVW-049, RVW-050]
  - impacts: [DES-007, TASK-016]
- **Status:** accepted
- **Decided by:** user

### DEC-013 — A restore validates on file choice and again before persisting

- **Sprint:** 3
- **Type:** architectural
- **Tier:** Gate
- **Date:** 2026-12-11
- **Activity:** /gse:design
- **Branch:** gse/sprint-03/integration
- **Decision:** `inspect()` validates row types when a backup file is chosen (rejecting it before the destructive Replace step), and `restore()` re-validates before writing; both run before any mutation.
- **Context:** `restore()` checks JSON shape and that each table is an array, but not the types inside rows; a payload with, say, an object where a string belongs is accepted, persisted, and white-screens the app — a state a reload does not clear (RVW-022).
- **Options considered:** (A) validate at file-choose time and re-validate in `restore()`; (B) validate only inside `restore()` at Replace time.
- **Chosen:** Option A.
- **Excluded alternative:** Option B — it still lets the user commit to a destructive action with a file the app already knows is invalid; the check is cheap, so there is no reason to defer it past the point of no return.
- **Rationale:** restoring is destructive and irreversible in the UI; error *prevention* at the earliest point beats error *recovery* at the last.
- **Consequence horizon:**
  - **Now:** the dialog shows a plain-language rejection (no table names, no "type") with `role="alert"` and focus moved to it; nothing is written.
  - **3 months:** malformed backups are refused before they can leave the store in a state a reload cannot fix.
  - **1 year:** "restore is always safe" holds for both the dialog path and any direct `restore()` caller.
- **Reversibility:** Low cost — a validation call at the pick boundary plus the one already present.
- **Review trigger:** if the validator grows to reject backups the app itself produces, the validator is the defect, not the backup.
- **Traces:**
  - derives_from: [REQ-007, RVW-022, RVW-132, RVW-133]
  - impacts: [DES-008, TASK-013]
- **Status:** accepted
- **Decided by:** user

### DEC-014 — Toolchain upgrade accepts the two breaking majors to clear all advisories

- **Sprint:** 3
- **Type:** external-dependency
- **Tier:** Gate
- **Date:** 2026-12-11
- **Activity:** /gse:design
- **Branch:** gse/sprint-03/integration
- **Decision:** upgrade vitest 3 → 5 (clears the tinypool critical), i18next 23 → 27 (clears the shipped moderate), and take the non-breaking `npm audit fix` for vite / source-map-js / postcss — so `npm audit --omit=dev --audit-level=moderate` and `npm audit --audit-level=high` both reach 0.
- **Context:** `npm audit` reports 2 critical, 4 high and 8 moderate advisories. The two blocking fixes are breaking majors: vitest 5 (via tinypool ≤2.1.1, a prototype-pollution → RCE gadget) and i18next 27 (a *shipped* dependency; the app renders every label and ingredient name through it).
- **Options considered:** (A) take both breaking majors plus the non-breaking fixes; (B) non-breaking fixes only; (C) upgrade everything to latest across the board.
- **Chosen:** Option A.
- **Excluded alternative:** Option B — it leaves a critical advisory and the only *shipped* advisory in place, so TASK-017's acceptance (and CI's audit gate) cannot pass. Option C was rejected as unbound risk for no additional security benefit.
- **Rationale:** a shipped-dependency advisory is a user-facing risk; a dev-toolchain RCE gadget is a build-pipeline risk. Both are cleared by scoped majors — a smaller change than leaving the gate red or suppressing it.
- **Consequence horizon:**
  - **Now:** i18next 27 must be re-checked across en/it/zh (the app's three locales) and vitest 5 re-run against the 75-test suite; expect a bump-and-retest cycle.
  - **3 months:** CI's `npm audit` gate is meaningful, not permanently suppressed.
  - **1 year:** toolchain versions are current and the "we'll patch later" debt recorded in sprint 1's review is closed.
- **Reversibility:** Medium cost — a major downgrade would need its own decision, but the upgrades are individually revertable in `package.json`.
- **Review trigger:** if i18next 27 or vitest 5 breaks behaviour the tests do not cover, re-open with the specific breakage; do not silently pin back.
- **Traces:**
  - derives_from: [REQ-102, RVW-080, RVW-081, RVW-084]
  - impacts: [DES-009, TASK-017, TASK-007]
- **Status:** accepted
- **Decided by:** user
