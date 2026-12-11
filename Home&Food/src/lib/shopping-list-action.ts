import { db } from "@/lib/db";
import { guessCategoryId, pantryKey } from "@/lib/ingredients";
import { missingIngredients } from "@/lib/recommendation";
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
 * The rows are `manual`: the list the user is shopping from is not the plan, so
 * the auto-regeneration must not later sweep them away. Nothing here touches the
 * pantry or the ranking (REQ-002 criterion 9).
 */

export type AddResult = {
  /** The canonical keys the call ensured are on the list, one per ingredient. */
  keys: string[];
};

/** The name a cook reads for a line, per language — mirrors `missingIngredients`. */
function displayName(
  line: { name_en: string; name_it: string | null; name_zh: string | null },
  lang: Lang,
): string {
  if (lang === "it") return line.name_it || line.name_en;
  if (lang === "zh") return line.name_zh || line.name_en;
  return line.name_en;
}

export async function addMissingToShoppingList(input: {
  recipe: Recipe;
  pantryKeys: Set<string>;
  lang: Lang;
}): Promise<AddResult> {
  const { recipe, pantryKeys, lang } = input;

  // Display text in the active language — used only to find the line, never
  // persisted. The key below is the identity.
  const missing = missingIngredients(recipe, pantryKeys, lang);
  if (!missing.length) return { keys: [] };

  const { data: categories, error: catErr } = await db
    .from("categories")
    .select("id, name")
    .order("sort_order");
  if (catErr) throw catErr;

  const byKey = new Map<string, TablesInsert<"shopping_list_items">>();
  for (const shown of missing) {
    const line = recipe.ingredient_lines.find(
      (l) => displayName(l, lang) === shown,
    );
    if (!line) continue;
    const name_en = (line.name_en ?? "").trim();
    if (!name_en) continue;
    const key = pantryKey(name_en);
    if (byKey.has(key)) continue;
    byKey.set(key, {
      source: "manual",
      item_key: key,
      name_en,
      name_it: line.name_it,
      name_zh: line.name_zh,
      category_id: guessCategoryId(name_en, categories ?? []),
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
