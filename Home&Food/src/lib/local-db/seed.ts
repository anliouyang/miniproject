/**
 * The seed rows: `backup/data/*.json`, exactly as the export wrote them.
 *
 * Importing the backup directly (rather than copying it into `src/`) keeps one
 * source of truth — refresh the backup and the app picks the new rows up on its
 * next reset.
 *
 * The one exception is `recipe_photos`, which is read from the generated
 * `recipe_photos.local.json`. That file is `recipe_photos.json` with every URL
 * already pointing at `public/recipe-photos/`, so no hosted URL reaches the
 * bundle and nothing has to be rewritten at runtime. `npm run photos`
 * regenerates it alongside the image files themselves.
 */
import categories from "../../../backup/data/categories.json";
import tags from "../../../backup/data/tags.json";
import recipes from "../../../backup/data/recipes.json";
import ingredient_lines from "../../../backup/data/ingredient_lines.json";
import recipe_photos from "../../../backup/data/recipe_photos.local.json";
import recipe_tags from "../../../backup/data/recipe_tags.json";
import plan_slots from "../../../backup/data/plan_slots.json";
import plan_slot_recipes from "../../../backup/data/plan_slot_recipes.json";
import pantry_items from "../../../backup/data/pantry_items.json";
import shopping_list_items from "../../../backup/data/shopping_list_items.json";
import restaurants from "../../../backup/data/restaurants.json";
import restaurant_visits from "../../../backup/data/restaurant_visits.json";

import { TABLES, normalize, type Row } from "./schema";

const RAW: Record<string, Row[]> = {
  categories,
  tags,
  recipes,
  ingredient_lines,
  recipe_photos,
  recipe_tags,
  plan_slots,
  plan_slot_recipes,
  pantry_items,
  shopping_list_items,
  restaurants,
  restaurant_visits,
};

/** A fresh, deep copy of the backup — safe to mutate. */
export function seedTables(): Record<string, Row[]> {
  const out: Record<string, Row[]> = {};
  for (const table of Object.keys(TABLES)) {
    out[table] = (RAW[table] ?? []).map((r) => normalize(table, r));
  }
  return out;
}

export const SEED_COUNTS = Object.fromEntries(
  Object.keys(TABLES).map((t) => [t, (RAW[t] ?? []).length]),
);
