import type { Recipe, TagCategory } from "@/types/recipe";

/**
 * Narrow a recipe list by selected tag ids.
 *
 * Semantics (frozen by the project card, pinned by TST-013):
 * - **OR within a tag category** — picking Vegetarian and Quick is not an
 *   intersection, it is the union of what either tag allows.
 * - **AND across categories** — a recipe must satisfy at least one selected tag
 *   in *every* category that has a selection.
 * - **No selection means no filtering**, so a recipe carrying no tags at all
 *   still shows under « All ».
 *
 * Extracted verbatim from `pages/RecipesPage` (DES-001) so the recommendation
 * can reuse the exact same rules instead of growing a second filter engine.
 */
export function filterRecipes(recipes: Recipe[], selected: Set<string>): Recipe[] {
  if (selected.size === 0) return recipes;
  const selectedByCat = new Map<TagCategory, Set<string>>();
  for (const r of recipes) {
    for (const tag of r.tags) {
      if (!selected.has(tag.id)) continue;
      const cat = tag.category as TagCategory;
      if (!selectedByCat.has(cat)) selectedByCat.set(cat, new Set());
      selectedByCat.get(cat)!.add(tag.id);
    }
  }
  return recipes.filter((r) => {
    const ids = new Set(r.tags.map((t) => t.id));
    for (const catIds of selectedByCat.values()) {
      if (![...catIds].some((id) => ids.has(id))) return false;
    }
    return true;
  });
}