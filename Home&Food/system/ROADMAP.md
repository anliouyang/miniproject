# ROADMAP.md — Home Recipes, Menu & Restaurant Tracker

**Status:** v1 — Sprint 0 defined
**Owner:** You + household

---

The PRD's Must-have list grew a lot through the challenge round — pantry,
structured ingredients, auto-regenerating shopping lists, restaurant/visit
history, three languages. Almost none of that is Sprint 0. The rule that
matters most here: **no auth, no writes, one public read.** That alone
disqualifies the planner, pantry, shopping list, and restaurant log
entirely — they're all write-heavy by nature. What's left is small on
purpose.

## Sprint 0 — V0 Generation

One working screen: the **Recipe Library** — the same screen you picked as
top priority for the Stitch mockup, which is a convenient coincidence: it's
also the only PRD pillar that's fundamentally a *read*.

### Must Generate
- [ ] Recipe Library: a filterable grid of recipe cards (photo, title, tag
      badges) — "Gourmet Ethereal" styling per DESIGN.md/SPEC.md (glass
      cards, Charcoal/Terracotta/Sage palette, EB Garamond + Hanken Grotesk
      with Noto Serif/Sans SC fallback)
- [ ] Search/filter bar: multi-select across cuisine, diet, time investment,
      and meal type, filtering the already-fetched recipe set
- [ ] Interface language switcher (EN / IT / 中文) — client-side only; a
      recipe's title/steps render in whichever language exists, falling
      back to English. No backend write involved
- [ ] Recipe detail view: tap a card → full ingredients + steps, read-only.
      No Edit/Delete controls yet — leave them out entirely rather than
      showing something disabled
- [ ] Responsive layout — this screen specifically, laptop and mobile
- [ ] **The one public Supabase read:** `recipes` joined with
      `ingredient_lines`, `recipe_tags` → `tags`, and `recipe_photos`. No
      auth required to read it

### Defer to Sprint 1+
- [ ] Add / edit / delete a recipe (the actual write-capable forms)
- [ ] Creating a brand-new custom tag (the "needs EN+IT+ZH labels" flow)
- [ ] Pantry — entirely: add/remove items, shopping-list matching
- [ ] Weekly Planner — entirely: assigning/removing recipes from slots
- [ ] Shopping List — entirely: generation, auto-regeneration, manual
      add/remove, checking items off
- [ ] Restaurant Log — entirely: logging a visit, scores, edit/delete
- [ ] The shared household login itself — Sprint 0 has no auth at all, so
      there's nothing to log into yet

### Backend notes
- Seed data (5–8 recipes) goes in via a migration/SQL script run directly
  through the Supabase MCP — **not** through an in-app "Add Recipe" form,
  since that form doesn't exist yet
- Seed a deliberate mix: a couple of recipes with English only (to prove the
  fallback works) and a couple with full English + Italian + Chinese
  content (to prove the language switch actually changes what's shown) —
  seeding everything in all three languages would hide bugs, not catch them
- `recipes`, `tags`, `recipe_tags`, `ingredient_lines`, `recipe_photos` need
  an RLS policy allowing public `SELECT`. Leave `INSERT`/`UPDATE`/`DELETE`
  locked down — there's no auth yet to gate them properly, so they should be
  unreachable, not just unbuilt
- Recipe photos: royalty-free stock food photography is fine for seed data;
  swap in real household photos once the upload feature lands in Sprint 1

## Sprint 1

Not scoped yet — pull from the Defer list above when this sprint starts.
Auth almost certainly comes first, since everything else in that list needs
it before it can be safely exposed. Run Prompt 09 (New Feature: Docs First)
or the System Sync Ritual to turn this into a real Must/Defer split when
you're ready to start it, rather than pre-planning it now.

## Sprint 2+

*(empty — not worth speculating about yet)*

## History

*(empty — the System Sync Ritual logs entries here each time it runs)*
