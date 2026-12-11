import { db } from "@/lib/db";
import { guessCategoryId } from "@/lib/ingredients";
import { missingIngredientKeys } from "@/lib/recommendation";
import type { Lang } from "@/lib/pick-lang";
import type { Recipe } from "@/types/recipe";
import type { TablesInsert } from "@/types/database";

/**
 * The « Dinner tonight » action: push a recipe's missing ingredients onto the
 * shopping list (REQ-003, DES-005, DEC-009).
 *
 * The write is **idempotent by construction**. Every ingredient resolves to one
 * canonical key, `pantryKey(name_en)` — the same identity the auto-regeneration
 * and the pantry use — and that key is what the row is written on. A second
 * press therefore lands on the existing row instead of creating another, and an
 * existing `checked` state is left untouched because `checked` is never part of
 * the payload. The visible text stays derived from `name_en` + the active
 * language; a display string is never persisted as identity.
 *
 * The keys come straight from `missingIngredientKeys`, never re-derived by
 * matching display text back to a line (RVW-091): two ingredients that render
 * identically in the active language are still two distinct keys and two rows.
 * `lang` remains part of the contract for the row's rendered text but is not an
 * input to identity.
 *
 * The rows are `manual`: the list the user is shopping from is not the plan, so
 * the auto-regeneration must not later sweep them away. Nothing here touches the
 * pantry or the ranking (REQ-002 criterion 9).
 */

export type AddResult = {
  /** The canonical keys the call ensured are on the list, one per ingredient. */
  keys: string[];
};

export async function addMissingToShoppingList(input: {
  recipe: Recipe;
  pantryKeys: Set<string>;
  lang: Lang;
}): Promise<AddResult> {
  const { recipe, pantryKeys } = input;

  // One canonical key per missing ingredient, computed by the engine — the
  // upsert is built from these keys directly (RVW-091).
  const missing = missingIngredientKeys(recipe, pantryKeys);
  if (!missing.length) return { keys: [] };

  const { data: categories, error: catErr } = await db
    .from("categories")
    .select("id, name")
    .order("sort_order");
  if (catErr) throw catErr;

  const byKey = new Map<string, TablesInsert<"shopping_list_items">>();
  for (const entry of missing) {
    byKey.set(entry.key, {
      source: "manual",
      item_key: entry.key,
      name_en: entry.name_en,
      name_it: entry.name_it,
      name_zh: entry.name_zh,
      category_id: guessCategoryId(entry.name_en, categories ?? []),
    });
  }

  if (!byKey.size) return { keys: [] };

  // One upsert per key, on the canonical identity. Omitting `checked` is what
  // keeps a ticked row ticked across a second press (REQ-003 criteria 1–3).
  const { error } = await db
    .from("shopping_list_items")
    .upsert([...byKey.values()], { onConflict: "item_key" });
  if (error) throw error;

  return { keys: [...byKey.keys()] };
}
