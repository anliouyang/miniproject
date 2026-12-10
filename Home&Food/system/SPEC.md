# SPEC.md — Home Recipes, Menu & Restaurant Tracker

**Status:** v1 — derived from PRD.md + DESIGN.md ("Gourmet Ethereal")
**Owner:** You + household

---

## Stack & Versions

- **React 19** + **TypeScript 5**
- **Tailwind CSS v4** — CSS-first config. No `tailwind.config.js`; theming
  lives in `src/index.css` via `:root` CSS variables and `@theme inline`,
  loaded through the `@tailwindcss/vite` plugin. `components.json` sets
  `"tailwind": { "config": "" }` (empty) to reflect this.
- **Shadcn/UI** — CSS-variable theming mode, `new-york` style
- **Vite** — latest stable
- **Supabase** — JS client, latest stable. The Supabase MCP server is
  connected to Claude Code (set up in the kickoff prompt) for schema,
  migrations, and types; the app itself talks to Supabase via the client
  library and env vars, same as any Supabase project
- **TanStack Query** — latest stable, for all Supabase data fetching/caching
- **react-i18next** (or equivalent) — interface-language switching between
  English, Italian, and Chinese. This is separate from recipe content
  translation, which is plain data-model columns, not an i18n library concern

## Design Token Mapping — DESIGN.md → Tailwind/Shadcn

DESIGN.md ships Material Design 3–style color roles (`primary`,
`on-primary`, `surface-container-*`, etc.). Tailwind v4 + Shadcn expect CSS
variables at `:root` in `src/index.css`. Map them like this:

| Shadcn variable | DESIGN.md token | Hex | Note |
|---|---|---|---|
| `--background` | `background` | `#fbf9f4` | |
| `--foreground` | `on-background` | `#1b1c19` | |
| `--card` | `surface-container-lowest` | `#ffffff` | base card surface, before the glass treatment (see below) is layered on |
| `--card-foreground` | `on-surface` | `#1b1c19` | |
| `--popover` | `surface-container-lowest` | `#ffffff` | |
| `--popover-foreground` | `on-surface` | `#1b1c19` | |
| `--primary` | `primary` | `#181b19` | Charcoal — **confirmed aligned this time**, DESIGN.md's own Buttons spec says Primary = "Solid Charcoal." No relabeling trap here like the previous design had |
| `--primary-foreground` | `on-primary` | `#ffffff` | |
| `--secondary` | `secondary-container` | `#fd9979` | lighter terracotta, for chip/tag "bubbles" |
| `--secondary-foreground` | `on-secondary-container` | `#763017` | |
| `--muted` | `surface-container` | `#f0eee9` | |
| `--muted-foreground` | `on-surface-variant` | `#444845` | |
| `--accent` | `on-tertiary-container` | `#8b9b8f` | **not** `tertiary`/`tertiary-container` — see sage note below |
| `--accent-foreground` | `on-primary` | `#ffffff` | |
| `--destructive` | `error` | `#ba1a1a` | |
| `--destructive-foreground` | `on-error` | `#ffffff` | |
| `--border` | `outline-variant` | `#c4c7c4` | thin, low-opacity — matches DESIGN.md's glass-panel edge description |
| `--ring` | `secondary` | `#96482e` | terracotta, per DESIGN.md Inputs: "focus states use a subtle color shift in the terracotta accent" |
| `--radius` | `rounded.DEFAULT` | `1rem` | up from the previous design's `0.5rem` — DESIGN.md's own scale goes up to `rounded-4xl` (2–3rem) for large containers; use that scale directly for per-component overrides |

**⚠️ The "sage" tokens don't do what the prose describes.** DESIGN.md's
prose calls tertiary *"a muted green used for secondary accents, background
gradients, and success states"* — but the actual `tertiary` (`#101e16`) and
`tertiary-container` (`#25332a`) values are both near-black, not a visible
sage at all. The token that actually reads as a usable muted sage is
`on-tertiary-container` (`#8b9b8f`), with `tertiary-fixed` (`#d6e7d9`) as a
light sage background tone. Use those two wherever the design calls for
"sage" — `--accent` is mapped to `on-tertiary-container` above for exactly
this reason, not to `tertiary-container` as you might expect by name.

**Typography:** `EB Garamond` (headlines) + `Hanken Grotesk` (body/labels),
per DESIGN.md. **Neither font includes Chinese glyphs** — verified: EB
Garamond's coverage is Latin-only ranges, and Hanken Grotesk's supported
scripts are Latin, Cyrillic, and Vietnamese. Since the interface must render
Chinese cleanly (PRD §6), give each a CJK fallback in the font stack so the
browser's normal per-character fallback handles the swap automatically —
no per-language font-switching logic needed:
```css
--font-headline: 'EB Garamond', 'Noto Serif SC', serif;
--font-body: 'Hanken Grotesk', 'Noto Sans SC', sans-serif;
```
Both Noto fonts are free, Google-hosted, and license-compatible — this keeps
English/Italian in the intended editorial serif while Chinese text still
renders in a matching serif/sans pairing instead of falling back to whatever
the OS ships.

**Glassmorphism is now central, not incidental.** Cards, modals, and the nav
bar all use translucent `backdrop-filter: blur()` surfaces over gradient
backgrounds, per DESIGN.md's Elevation section — a real shift from the
previous design's solid cards. Two build implications: (1) every glass
surface needs *something* behind it — a gradient or photo layer — or it
just reads as a flat tinted box; the page can no longer sit on a single flat
background color. (2) `backdrop-filter: blur()` is real GPU work on every
scroll frame — worth testing on an actual mid-range phone given the PRD's
"phone propped up while cooking" use case, not just a laptop, before it
ships broadly.

For anything else not in this table (chip states, shadow tinting, layout
asymmetry), follow DESIGN.md's own Components/Elevation/Layout sections
directly — this section only covers the base Shadcn theme wiring.

## Naming Conventions

- Components: PascalCase, one per file — `RecipeCard.tsx`
- Hooks: camelCase, `use` prefix — `useShoppingList.ts`
- Non-component files (utils, lib): kebab-case — `format-quantity.ts`
- Folders: kebab-case — `shopping-list/`
- Supabase tables & columns: snake_case — `recipe_photos`, `ingredient_lines`
- TypeScript types/interfaces: PascalCase, no `I` prefix — `Recipe`, not `IRecipe`
- Translation keys: dot-scoped by feature — `recipes.addButton`, `planner.emptySlot`

## Folder Structure

```
src/
  components/
    ui/              # shadcn primitives — do not hand-edit
    recipes/
    pantry/
    planner/
    shopping-list/
    restaurants/
    layout/
  pages/
    RecipesPage.tsx
    PlannerPage.tsx
    ShoppingListPage.tsx
    RestaurantsPage.tsx
  lib/
    supabase.ts      # client init, reads env vars
    i18n.ts
  hooks/
  types/
    database.ts      # generated Supabase types
  locales/
    en.json
    it.json
    zh.json
  index.css          # Tailwind v4 theme — DESIGN.md tokens live here
```

## Key Constraints & Non-Negotiables

- Stack is fixed as above — don't swap frameworks or the backend mid-build
- English is canonical everywhere it matters structurally: required on every
  recipe, and the only language pantry-matching and shopping-list generation
  read from
- New custom tags (cuisine, diet) require English, Italian, and Chinese
  labels before they can be saved — no partially-translated tags
- Recipe title/steps live as three columns each (`_en` required, `_it`/`_zh`
  nullable) — see Data Model
- Ingredient names follow the same per-language pattern; quantity and unit
  are language-agnostic and stored once (unit labels are translated for
  display via the interface i18n layer, not stored per language)
- Photos belong to the recipe as a whole, never to one language version
- Deleting a recipe assigned to a plan slot: confirm first, then set that
  slot's `recipe_id` to null — never silently delete the slot row or
  auto-assign a replacement
- Shopping list items carry a `source` of `auto` or `manual`. Only `auto`
  items are touched when the list regenerates; `manual` items change only
  through direct user action
- Pantry matching is a case-insensitive exact match on ingredient name
  against `ingredient_lines.name_en` — no fuzzy matching, no quantity
  subtraction in v1
- Single shared login for the household — no `household_id`/`user_id`
  scoping on any table in v1 (see Data Model)

## Data Model

**recipes** — one row per recipe
- `title_en` (required), `title_it`, `title_zh`
- `steps_en` (required), `steps_it`, `steps_zh`
- `created_at`, `updated_at`

**ingredient_lines** — many per recipe, ordered
- `recipe_id` → recipes
- `sort_order`, `quantity`, `unit`
- `name_en` (required), `name_it`, `name_zh`

**recipe_photos** — many per recipe
- `recipe_id` → recipes
- `url`, `sort_order`

**tags** — shared vocabulary for cuisine / diet / time investment / meal type
- `category` (`cuisine` | `diet` | `time_investment` | `meal_type`)
- `label_en`, `label_it`, `label_zh` — all required (see constraints)

**recipe_tags** — join table, many-to-many
- `recipe_id` → recipes, `tag_id` → tags

**pantry_items** — shared household inventory
- `name` (matched against `ingredient_lines.name_en`)
- `created_at`

**plan_slots** — one row per day + meal slot
- `date`, `meal_type` (`breakfast` | `lunch_dinner`)
- `recipe_id` → recipes, nullable (null = empty slot)

**shopping_list_items**
- `source` (`auto` | `manual`)
- `name`, `quantity`, `unit`, `checked` (boolean)

**restaurants**
- `name`, `created_at`

**restaurant_visits** — many per restaurant
- `restaurant_id` → restaurants
- `visit_date`
- `score_location`, `score_environment`, `score_service`, `score_pricing`,
  `score_taste` — each 1–5
- `comments`, `created_at`, `updated_at`

**Relationships at a glance:** recipes → many ingredient_lines, many
recipe_photos, many tags (via recipe_tags), and many plan_slots (a recipe can
be planned repeatedly across weeks). restaurants → many restaurant_visits.
`shopping_list_items` and `pantry_items` stand alone as tables — they relate
to recipes only through the name-matching logic above, not foreign keys.
