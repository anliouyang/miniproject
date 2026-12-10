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
