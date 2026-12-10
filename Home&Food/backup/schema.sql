-- KitchenMate schema — snapshot of the Supabase `public` schema.
--
-- Run this first, then data.sql, to rebuild the database anywhere Postgres 14+
-- runs (a local Postgres, a new Supabase project, Docker, …).
--
-- The row-level-security policies at the bottom are what let the app talk to
-- Supabase with only the anon key. They are open on purpose: this is a single
-- shared household login with no per-user scoping (SPEC.md §Key Constraints).
-- On a plain local Postgres you can skip that section entirely.

create extension if not exists pgcrypto;  -- gen_random_uuid()

-- ---------------------------------------------------------------- tables

create table if not exists public.categories (
  id          uuid        primary key default gen_random_uuid(),
  name        text        not null,
  name_it     text,
  name_zh     text,
  color       text        not null,
  icon        text,
  sort_order  integer     not null default 0,
  created_at  timestamptz not null default now()
);

create table if not exists public.tags (
  id        uuid primary key default gen_random_uuid(),
  category  text not null
    check (category in ('cuisine', 'diet', 'time_investment', 'meal_type')),
  label_en  text not null,
  label_it  text not null,
  label_zh  text not null
);

create table if not exists public.recipes (
  id         uuid        primary key default gen_random_uuid(),
  title_en   text        not null,
  title_it   text,
  title_zh   text,
  steps_en   text        not null,
  steps_it   text,
  steps_zh   text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ingredient_lines (
  id         uuid    primary key default gen_random_uuid(),
  recipe_id  uuid    not null references public.recipes(id) on delete cascade,
  sort_order integer not null default 0,
  quantity   numeric,
  unit       text,
  name_en    text    not null,
  name_it    text,
  name_zh    text
);

create table if not exists public.recipe_photos (
  id         uuid    primary key default gen_random_uuid(),
  recipe_id  uuid    not null references public.recipes(id) on delete cascade,
  url        text    not null,
  sort_order integer not null default 0
);

create table if not exists public.recipe_tags (
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  tag_id    uuid not null references public.tags(id)    on delete cascade,
  primary key (recipe_id, tag_id)
);

create table if not exists public.plan_slots (
  id        uuid    primary key default gen_random_uuid(),
  date      date    not null,
  meal_type text    not null
    check (meal_type in ('breakfast', 'lunch', 'dinner')),
  eat_out   boolean not null default false,
  takeaway  boolean not null default false,
  cook_home boolean not null default false,
  -- Set when the meal is marked cooked; cooked slots stop feeding the auto
  -- shopping list.
  cooked_at timestamptz,
  unique (date, meal_type)
);

create table if not exists public.plan_slot_recipes (
  id         uuid    primary key default gen_random_uuid(),
  slot_id    uuid    not null references public.plan_slots(id) on delete cascade,
  recipe_id  uuid    not null references public.recipes(id)    on delete cascade,
  sort_order integer not null default 0,
  servings   integer not null default 1 check (servings >= 1),
  unique (slot_id, recipe_id)
);

create table if not exists public.pantry_items (
  id          uuid        primary key default gen_random_uuid(),
  name_en     text        not null,
  name_it     text,
  name_zh     text,
  category_id uuid        references public.categories(id) on delete set null,
  created_at  timestamptz not null default now()
);

create table if not exists public.shopping_list_items (
  id          uuid        primary key default gen_random_uuid(),
  source      text        not null check (source in ('auto', 'manual')),
  name_en     text        not null,
  name_it     text,
  name_zh     text,
  quantity    numeric,
  unit        text,
  checked     boolean     not null default false,
  category_id uuid        references public.categories(id) on delete set null,
  created_at  timestamptz not null default now()
);

create table if not exists public.restaurants (
  id         uuid        primary key default gen_random_uuid(),
  name       text        not null,
  created_at timestamptz not null default now()
);

create table if not exists public.restaurant_visits (
  id                uuid        primary key default gen_random_uuid(),
  restaurant_id     uuid        not null references public.restaurants(id) on delete cascade,
  visit_date        date        not null,
  score_location    integer     not null check (score_location    between 1 and 5),
  score_environment integer     not null check (score_environment between 1 and 5),
  score_service     integer     not null check (score_service     between 1 and 5),
  score_pricing     integer     not null check (score_pricing     between 1 and 5),
  score_taste       integer     not null check (score_taste       between 1 and 5),
  comments          text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Pre-normalization snapshot taken 2026-08-12, before ingredient names and
-- units were made consistent. Same columns as ingredient_lines, no constraints.
create table if not exists public.ingredient_lines_backup_2026_08_12 (
  id         uuid,
  recipe_id  uuid,
  sort_order integer,
  quantity   numeric,
  unit       text,
  name_en    text,
  name_it    text,
  name_zh    text
);

-- --------------------------------------------------------------- indexes

create index if not exists idx_ingredient_lines_recipe    on public.ingredient_lines    (recipe_id);
create index if not exists idx_recipe_photos_recipe       on public.recipe_photos       (recipe_id);
create index if not exists idx_recipe_tags_tag            on public.recipe_tags         (tag_id);
create index if not exists idx_plan_slot_recipes_slot     on public.plan_slot_recipes   (slot_id);
create index if not exists idx_plan_slot_recipes_recipe   on public.plan_slot_recipes   (recipe_id);
create index if not exists idx_plan_slots_date_cooked     on public.plan_slots          (date, cooked_at);
create index if not exists idx_pantry_items_category      on public.pantry_items        (category_id);
create index if not exists idx_shopping_list_items_category on public.shopping_list_items (category_id);
create index if not exists idx_restaurant_visits_restaurant on public.restaurant_visits (restaurant_id);

-- Pantry matching is case-insensitive, and the app relies on this uniqueness to
-- swallow duplicate adds.
create unique index if not exists idx_pantry_items_name_lower
  on public.pantry_items (lower(name_en));

-- ------------------------------------------------- row-level security (Supabase)
-- Skip this whole section on a plain local Postgres — it needs Supabase's roles.

do $$
declare t text;
begin
  foreach t in array array[
    'categories', 'tags', 'recipes', 'ingredient_lines', 'recipe_photos',
    'recipe_tags', 'plan_slots', 'plan_slot_recipes', 'pantry_items',
    'shopping_list_items', 'restaurants', 'restaurant_visits'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy "public read %1$s" on public.%1$I for select using (true)', t);
    execute format(
      'create policy "public write %1$s" on public.%1$I for all using (true) with check (true)', t);
  end loop;
exception
  when duplicate_object then null;  -- policies already there
  when undefined_object then null;  -- not a Supabase database
end $$;
