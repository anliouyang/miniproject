# Seed Prompt — paste this into Claude Code

**Before pasting this:** finish Step 0 from Prompt 05 in the prompt library —
project folder created, `/init` run for a starting `CLAUDE.md`, and the
Supabase MCP server connected and confirmed with `/mcp`. Then enter plan
mode (`Shift+Tab` twice, or `/plan`) and paste everything below as your
first message.

No Stitch screenshots are attached here — none were uploaded to this
conversation, only the DESIGN.md token files. If you export screenshots
later, see Prompt 05's "Visual North Star" section for how to attach them
alongside a prompt like this one.

---

You are about to receive four files that define my web application.
Your task: build the V0 frontend — the Sprint 0 scope defined in ROADMAP.md only.
Use the exact stack specified in SPEC.md.

⚠️ CRITICAL CONSTRAINTS:
1. Only implement what is listed under "Must Generate" in ROADMAP.md Sprint 0.
2. Do NOT start anything listed under "Defer to Sprint 1+" — a partial auth or a
   half-done feature is worse than no feature at all.
3. When Sprint 0 is complete: STOP. Give me a summary of what was built and wait
   for my instruction before touching anything else.
4. Use ONLY the Supabase project already connected via MCP. Do NOT create a new
   Supabase project or suggest an alternative backend. If `/mcp` does not show a
   connected `supabase` server, STOP and tell me immediately — do not proceed
   until I confirm the connection is set up.
5. FALLBACK — if the Supabase MCP tools are unavailable or a migration call fails,
   output the complete SQL creation script for all tables defined in SPEC.md,
   including columns, types, constraints, foreign keys, and RLS policies. Format
   it as a single copy-pasteable SQL block for the Supabase SQL Editor. Do NOT
   skip this step if migrations fail — the script is mandatory, not optional.

Enter plan mode before building: explain your approach step by step, list exactly
what you will build, and confirm it matches the Sprint 0 scope. Wait for my
approval before writing a single line of code.

--- PRD.md ---

# Home Recipes, Menu & Restaurant Tracker — PRD

**Status:** Finalized v1 — ready for Stitch (Prompt 02) and SPEC.md (Prompt 03)
**Owner:** You + household

---

## 1. Overview & Problem

Recipes worth repeating live scattered across notes, screenshots, and memory
instead of one searchable place. Deciding what to eat this week, then writing
a shopping list from scratch, is repetitive manual work every single week.
Restaurant visits get forgotten the moment they're over, so good and bad
experiences don't inform the next choice.

This app centralizes home recipes (with photos), turns a handpicked weekly
plan into a shopping list that already knows what's in your pantry, and keeps
a structured, scored log of restaurants visited — all shared between you and
your household, in English, Italian, and Chinese.

## 2. Goals

- Make it fast to assemble a week's plan from recipes you've already saved,
  filtered by cuisine, diet, or how much time you have
- Turn a finished plan into a ready-to-use shopping list with no manual
  re-transcription of ingredients
- Avoid re-buying what's already in the house by keeping the shopping list
  aware of a shared pantry
- Keep a lasting, structured record of restaurant experiences instead of
  relying on memory
- Build a personal, photo-illustrated archive of every home-cooked recipe
  worth repeating, readable in the household's own languages

## 3. Non-Goals (v1)

- Not a public recipe-sharing or social platform
- Not a nutrition or calorie tracker
- Not an automatic or AI-driven meal planner — planning stays human-curated,
  assisted by filters, not decided by an algorithm
- Not a photo-to-recipe extraction tool — recipes are typed in
- Not an automatic-translation feature — each language version of a recipe is
  entered by hand, not machine-translated from another

## 4. Users

One household (you + partner), sharing the same recipes, pantry, plans,
shopping lists, and restaurant log. No public or guest-facing view.

**Assumption:** a single shared login for v1, rather than individual accounts
with separate permissions. Flag this if you'd rather each have your own login
into shared data.

## 5. Features

### 5.1 Recipes & Photos
- Add a recipe in **English**: title, ingredients as **structured entries**
  (name, quantity, unit — not one free-text block), and steps. English is
  required on every recipe
- Add the **Italian** and/or **Chinese** version of a recipe's title,
  ingredients, and steps at any time after creation — independently, not by
  auto-translating the English version
- Edit any language version of a recipe at any time, including English
- Delete a recipe entirely — all of its language versions and photos go with
  it. If the recipe is currently assigned in this week's plan, deleting it
  warns you first, then removes it and leaves that slot empty until you pick
  a replacement (see §5.3) — nothing gets auto-filled in
- Attach one or more photos to a recipe — photos are shared across all
  language versions, not duplicated per language
- Tag a recipe by **cuisine** (Chinese, Italian, Pan-Asian, Pan-European, and
  your own custom tags), **diet** (Vegetarian / Vegan / No restriction),
  **time investment** (e.g. Quick / Standard / Project — exact labels
  finalized in SPEC.md), and **meal type** (breakfast / lunch-dinner). A
  recipe can carry more than one tag per category — a frittata can be tagged
  both breakfast and lunch/dinner
- A search/filter bar over the recipe library, combining any of cuisine,
  diet, time investment, and meal type

### 5.2 Pantry (Food Inventory)
- A shared list of food items currently in the house, tracked by name (e.g.
  "onions", "soy sauce") rather than precise quantities
- Add or remove pantry items directly, at any time
- When the shopping list is generated, any ingredient that matches a pantry
  item is automatically left off it
- **Assumption:** matching is by ingredient name, not amount — having
  "onions" in the pantry excludes onions from the shopping list entirely,
  it doesn't partially subtract toward a recipe's required amount.
  Quantity-aware matching is a bigger feature (see §8, Could have)

### 5.3 Menu Planning & Shopping List
- A weekly planner with slots for breakfast and lunch/dinner
- Assign a recipe to a slot by browsing the filtered recipe list — handpicked,
  not auto-selected
- A shopping list generated automatically from every ingredient in every
  recipe on the plan, minus anything already in the pantry (§5.2)
- Check items off the list as you shop
- The list **regenerates automatically** whenever the plan changes. Items
  still needed keep their checked/unchecked state across a regeneration;
  items no longer needed drop off; newly needed items are added unchecked
- Manually add or remove items on the shopping list independent of what the
  plan or pantry produce (e.g. add "paper towels", or drop something you'll
  get elsewhere). Manual additions and removals persist through automatic
  regeneration — they aren't wiped out by a plan change

### 5.4 Restaurant Log
- A **restaurant** is its own entity (name, at minimum); it can have
  **multiple visits** logged against it over time — visits aren't
  disconnected one-off entries
- Log a visit: date, and scores across **location, environment, service,
  pricing, and taste**, each on a **1–5 scale**
- Free-text comments per visit
- View restaurants with their visit history attached
- Edit or delete a logged visit at any time
- An overall score per visit (**assumption:** the average of the five 1–5
  scores, rather than a separately entered number — flag if you want a
  distinct overall rating)

## 6. Platform & Localization

- **Responsive web app** — must work well at both laptop/desktop and mobile
  widths. Still one responsive web app, not a separate native mobile app.
- **Three languages, and they apply in two different ways:**
  - **Interface language** (navigation, labels, buttons): switchable at any
    time between English, Italian, and Chinese. English is the default.
  - **Recipe content language**: each recipe carries its own English
    (required), Italian (optional), and Chinese (optional) versions, filled
    in and edited independently — see §5.1.
- When a recipe is viewed and it has no content yet in the current interface
  language, show the English version as a fallback.
- Cuisine, diet, and time-investment **tags** are a fixed-but-extensible set
  of labels, not free-text recipe content — they get translated display
  labels for the interface, not a separate per-recipe translation step.
  **Adding a brand-new custom tag requires its English, Italian, and Chinese
  label all at once** — partially-translated tags aren't allowed.
- **Assumption:** shopping list generation and menu-slot filtering use each
  recipe's English content as the canonical source, since English is the one
  guaranteed to exist. Italian/Chinese content is for reading, not for the
  underlying planning logic.

## 7. User Stories

- As a home cook, I want to save a recipe with structured ingredients, steps,
  and a photo, so I don't lose track of dishes I've made before.
- As a home cook, I want to tag each recipe by cuisine, diet, and how long it
  takes, so I can quickly find something that matches my mood or constraints.
- As a bilingual household, I want to save a recipe in English now and fill
  in the Italian or Chinese version whenever I get to it, so a language gap
  never blocks me from saving a recipe today.
- As a household planning the week, I want to assign recipes to breakfast and
  lunch/dinner slots by browsing filtered lists, so meal planning takes
  minutes instead of a daily "what's for dinner" debate.
- As a household, I want a warning before a recipe currently in this week's
  plan gets deleted, so we don't end up with a mystery empty meal slot.
- As a household planning the week, I want a shopping list generated
  automatically from whatever's on the plan and what we already own, so we
  stop re-buying onions we already have.
- As someone who eats out often, I want to log a restaurant visit with scores
  across location, environment, service, pricing, and taste, plus my own
  notes, so I remember whether a place is actually worth going back to.
- As a household, I want every visit to a restaurant grouped under that one
  restaurant, so we can tell whether a place has gotten better or worse over
  repeat visits.
- As a bilingual household, I want to switch the interface between English,
  Italian, and Chinese, so whoever's using the app is comfortable reading it.
- As someone cooking with my phone propped up, I want the planner and a
  recipe's steps to be just as usable on mobile as on a laptop.

## 8. MoSCoW → MVP

**Must have — this is the MVP:**
- Recipes: add in English, tag (cuisine / diet / time / meal type, each
  multi-select), attach photo, filter via a search bar
- Ingredients stored as structured entries (name, quantity, unit)
- Recipe content stored per-language: English required; Italian and Chinese
  optional, addable and editable at any time, independently of each other
- Edit or delete any recipe at any time — deleting one used in the active
  plan warns first, then empties that slot
- Pantry: add/remove items directly; shopping list automatically excludes
  anything already in the pantry
- Planner: assign recipes to breakfast/lunch-dinner slots via filtered browsing
- Shopping list: auto-generated from the plan minus the pantry; check items
  off as you shop; regenerates automatically on plan changes, preserving
  checkmarks for items still needed; manual additions/removals persist
  through regeneration
- Restaurant log: restaurants can have multiple visits logged over time, each
  scored 1–5 across the 5 dimensions, with notes
- Edit or delete a logged restaurant visit at any time
- Responsive layout that works well on both laptop and mobile browsers
- Interface language switcher: English, Italian, Chinese
- New custom tags require English, Italian, and Chinese labels all at once

**Should have — soon after MVP:**
- Sort/filter the restaurant list

**Could have — nice, not urgent:**
- Free-text recipe search (across titles/ingredients, not just tags)
- Combine duplicate ingredients across recipes into one shopping-list line
- Carry over last week's plan as a starting point
- Photos on restaurant visits
- Quantity-aware pantry matching — partially subtracting toward a recipe's
  required amount instead of excluding an ingredient outright

**Won't have — v1:**
- Photo/AI recipe extraction (confirmed: typed entry only)
- AI or automatic translation between languages — every language version is
  typed by hand
- Serving-size scaling
- Nutrition/calorie tracking
- Public sharing, social features, map integration

## 9. Assumptions & Open Questions

- Single shared household login, not individual accounts — confirm or push back
- No serving-size scaling — a recipe's shopping-list contribution assumes its
  base serving size as written
- Cuisine and diet tags are both open, extensible sets, not fixed lists —
  your examples are starting points
- Time-investment uses simple buckets rather than exact minutes; exact
  buckets get decided in SPEC.md
- Restaurant overall score = average of the five 1–5 scores, not a separate field
- Recipe translation is manual, per language, and optional beyond English —
  a recipe is valid and usable with English content only
- A recipe missing content in the current interface language falls back to
  showing English
- Shopping list and planner logic run off each recipe's English content
- Photos are shared across a recipe's language versions, not stored per-language
- Pantry matching is name-based only (presence/absence), not quantity-aware
- Shopping list checkmarks survive an automatic regeneration for items still
  needed; manual additions/removals survive it too
- Deleting a recipe used in the active plan warns, then leaves the slot
  empty — no replacement is auto-picked
- **Interpreted "add 2 tag categories" as:** one genuinely new category, Diet
  (Vegetarian / Vegan / No restriction), plus re-confirming Cuisine now
  supports multiple tags per recipe. Your second listed value set matched
  Cuisine's existing values exactly, so I read it as reinforcement, not a
  separate mystery category — flag if you meant something else there

--- SPEC.md ---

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
| `--primary` | `primary` | `#181b19` | Charcoal — confirmed aligned this time, DESIGN.md's own Buttons spec says Primary = "Solid Charcoal." No relabeling trap here like the previous design had |
| `--primary-foreground` | `on-primary` | `#ffffff` | |
| `--secondary` | `secondary-container` | `#fd9979` | lighter terracotta, for chip/tag "bubbles" |
| `--secondary-foreground` | `on-secondary-container` | `#763017` | |
| `--muted` | `surface-container` | `#f0eee9` | |
| `--muted-foreground` | `on-surface-variant` | `#444845` | |
| `--accent` | `on-tertiary-container` | `#8b9b8f` | not `tertiary`/`tertiary-container` — see sage note below |
| `--accent-foreground` | `on-primary` | `#ffffff` | |
| `--destructive` | `error` | `#ba1a1a` | |
| `--destructive-foreground` | `on-error` | `#ffffff` | |
| `--border` | `outline-variant` | `#c4c7c4` | thin, low-opacity — matches DESIGN.md's glass-panel edge description |
| `--ring` | `secondary` | `#96482e` | terracotta, per DESIGN.md Inputs: "focus states use a subtle color shift in the terracotta accent" |
| `--radius` | `rounded.DEFAULT` | `1rem` | up from the previous design's `0.5rem` — DESIGN.md's own scale goes up to `rounded-4xl` (2–3rem) for large containers; use that scale directly for per-component overrides |

⚠️ The "sage" tokens don't do what the prose describes. DESIGN.md's
prose calls tertiary "a muted green used for secondary accents, background
gradients, and success states" — but the actual `tertiary` (`#101e16`) and
`tertiary-container` (`#25332a`) values are both near-black, not a visible
sage at all. The token that actually reads as a usable muted sage is
`on-tertiary-container` (`#8b9b8f`), with `tertiary-fixed` (`#d6e7d9`) as a
light sage background tone. Use those two wherever the design calls for
"sage" — `--accent` is mapped to `on-tertiary-container` above for exactly
this reason, not to `tertiary-container` as you might expect by name.

Typography: `EB Garamond` (headlines) + `Hanken Grotesk` (body/labels),
per DESIGN.md. Neither font includes Chinese glyphs — verified: EB
Garamond's coverage is Latin-only ranges, and Hanken Grotesk's supported
scripts are Latin, Cyrillic, and Vietnamese. Since the interface must render
Chinese cleanly (PRD §6), give each a CJK fallback in the font stack so the
browser's normal per-character fallback handles the swap automatically —
no per-language font-switching logic needed:
--font-headline: 'EB Garamond', 'Noto Serif SC', serif;
--font-body: 'Hanken Grotesk', 'Noto Sans SC', sans-serif;
Both Noto fonts are free, Google-hosted, and license-compatible — this keeps
English/Italian in the intended editorial serif while Chinese text still
renders in a matching serif/sans pairing instead of falling back to whatever
the OS ships.

Glassmorphism is now central, not incidental. Cards, modals, and the nav
bar all use translucent `backdrop-filter: blur()` surfaces over gradient
backgrounds, per DESIGN.md's Elevation section — a real shift from the
previous design's solid cards. Two build implications: (1) every glass
surface needs something behind it — a gradient or photo layer — or it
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

--- DESIGN.md ---

name: Gourmet Ethereal
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#444845'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#747875'
  outline-variant: '#c4c7c4'
  surface-tint: '#5c5f5d'
  primary: '#181b19'
  on-primary: '#ffffff'
  primary-container: '#2d302e'
  on-primary-container: '#959895'
  inverse-primary: '#c5c7c4'
  secondary: '#96482e'
  on-secondary: '#ffffff'
  secondary-container: '#fd9979'
  on-secondary-container: '#763017'
  tertiary: '#101e16'
  on-tertiary: '#ffffff'
  tertiary-container: '#25332a'
  on-tertiary-container: '#8b9b8f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e3e0'
  primary-fixed-dim: '#c5c7c4'
  on-primary-fixed: '#191c1a'
  on-primary-fixed-variant: '#444745'
  secondary-fixed: '#ffdbd0'
  secondary-fixed-dim: '#ffb59e'
  on-secondary-fixed: '#390b00'
  on-secondary-fixed-variant: '#783119'
  tertiary-fixed: '#d6e7d9'
  tertiary-fixed-dim: '#bacbbe'
  on-tertiary-fixed: '#111e16'
  on-tertiary-fixed-variant: '#3b4a40'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  display-lg: { fontFamily: ebGaramond, fontSize: 64px, fontWeight: '500', lineHeight: '1.1', letterSpacing: -0.02em }
  headline-lg: { fontFamily: ebGaramond, fontSize: 40px, fontWeight: '500', lineHeight: '1.2' }
  headline-lg-mobile: { fontFamily: ebGaramond, fontSize: 32px, fontWeight: '500', lineHeight: '1.2' }
  headline-md: { fontFamily: ebGaramond, fontSize: 28px, fontWeight: '500', lineHeight: '1.3' }
  body-lg: { fontFamily: hankenGrotesk, fontSize: 18px, fontWeight: '400', lineHeight: '1.6' }
  body-md: { fontFamily: hankenGrotesk, fontSize: 16px, fontWeight: '400', lineHeight: '1.5' }
  label-lg: { fontFamily: hankenGrotesk, fontSize: 14px, fontWeight: '600', lineHeight: '1.2', letterSpacing: 0.05em }
  label-sm: { fontFamily: hankenGrotesk, fontSize: 12px, fontWeight: '500', lineHeight: '1.2' }
rounded: { sm: 0.5rem, DEFAULT: 1rem, md: 1.5rem, lg: 2rem, xl: 3rem, full: 9999px }
spacing: { unit: 8px, container-padding: 64px, gutter: 32px, section-gap: 128px, glass-padding: 40px }

## Brand & Style
The design system embodies a "refined and gourmet" persona, shifting away from playful vibrancy toward an elegant, airy, and editorial aesthetic. It is tailored for a sophisticated audience that values culinary artistry and high-end lifestyle experiences.

The visual style is a blend of Minimalism and Glassmorphism. It utilizes generous whitespace and an asymmetric layout to create a breathable, high-fashion magazine feel. Backgrounds are not static; they are dynamic, featuring soft, blurry gradients that suggest heat, steam, or fresh ingredients without being literal. Translucent surfaces and subtle backdrop blurs provide a sense of depth and lightweight sophistication.

## Colors
The palette is grounded in a muted, organic spectrum that evokes a high-end kitchen environment.
- Primary (Charcoal): Used for primary typography and high-contrast UI actions. It provides the "ink" for the editorial feel.
- Secondary (Terracotta): A warm, earthy accent used sparingly for price tags, notifications, or call-to-action highlights.
- Tertiary (Sage): A muted green used for secondary accents, background gradients, and success states, connecting the UI to fresh herbs and nature.
- Neutral (Cream): The base surface color. It is softer than pure white, providing a warm, parchment-like canvas for the glassmorphic layers.

Backgrounds should frequently use a mix of these colors in large, low-opacity radial blurs to create a "glow" effect behind glass panels.

## Typography
The typography strategy relies on the high-contrast pairing of a classical serif and a technical sans-serif. EB Garamond is used for all headings and display text, set with tight tracking at large sizes for an editorial, "prestige" look. Hanken Grotesk handles all functional UI elements, body text, and labels — a clean, modern counterpoint ensuring high legibility. Labels should often use uppercase styling with increased letter spacing.

## Layout & Spacing
A fluid, asymmetrical grid that prioritizes breathing room over density. Content should not always be centered — use 12-column grids but allow food photography to break out of containers or overlap borders for a layered effect. Desktop needs wide safe zones (64px+); mobile stacks vertically but keeps high top margins (128px+) between major sections. Glass panels get generous internal padding (40px) to feel premium.

## Elevation & Depth
Depth comes from Glassmorphism and soft ambient shadows, not z-index layers. Glass panels use a semi-transparent background (e.g. rgba(255,255,255,0.4)) with backdrop-filter: blur(20px), defined by ultra-thin (1px) low-opacity white borders. Shadows are highly diffused and tinted with the background color, blur radius 40–60px at 5% opacity. Imagery sits at the highest layer, often casting a soft shadow onto the glass panels beneath it.

## Shapes
Extreme roundedness throughout. Main containers use rounded-4xl (2–3rem). Buttons and small cards use pill-shaped (rounded-full) or rounded-2xl corners. Food photography is either perfectly circular or uses the same rounded-4xl treatment as containers.

## Components
- Buttons — Primary: solid Charcoal, white Hanken Grotesk text, pill-shaped. Secondary: ghost style, 1px charcoal border or low-contrast cream fill. Action: small circular buttons with backdrop-blur for navigation.
- Cards — never solid; always the glassmorphic recipe (blur + translucent fill + thin border), high internal margins. Product cards should have imagery that physically overflows the card boundary.
- Inputs & Fields — minimalist: a single underline or a soft rounded-xl glass container. Focus states shift color toward the terracotta accent.
- Chips & Tags — small, pill-shaped. Use the secondary terracotta color for price "bubbles."
- Navigation — a floating glass bar, or a minimal top-aligned layout with wide spacing between links.

--- ROADMAP.md ---

# ROADMAP.md — Home Recipes, Menu & Restaurant Tracker

**Status:** v1 — Sprint 0 defined
**Owner:** You + household

---

The PRD's Must-have list grew a lot through the challenge round — pantry,
structured ingredients, auto-regenerating shopping lists, restaurant/visit
history, three languages. Almost none of that is Sprint 0. The rule that
matters most here: no auth, no writes, one public read. That alone
disqualifies the planner, pantry, shopping list, and restaurant log
entirely — they're all write-heavy by nature. What's left is small on
purpose.

## Sprint 0 — V0 Generation

One working screen: the Recipe Library — the same screen you picked as
top priority for the Stitch mockup, which is a convenient coincidence: it's
also the only PRD pillar that's fundamentally a read.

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
- [ ] The one public Supabase read: `recipes` joined with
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
  through the Supabase MCP — not through an in-app "Add Recipe" form,
  since that form doesn't exist yet
- Seed a deliberate mix: a couple of recipes with English only (to prove the
  fallback works) and a couple with full English + Italian + Chinese
  content (to prove the language switch actually changes what's shown) —
  seeding everything in all three languages would hide bugs, not catch them
- `recipes`, `tags`, `recipe_tags`, `ingredient_lines`, `recipe_photos` need
  an RLS policy allowing public SELECT. Leave INSERT/UPDATE/DELETE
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

(empty — not worth speculating about yet)

## History

(empty — the System Sync Ritual logs entries here each time it runs)

---

Sprint 0 done → stop and report. Do not proceed to Sprint 1 autonomously.
