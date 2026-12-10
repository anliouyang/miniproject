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