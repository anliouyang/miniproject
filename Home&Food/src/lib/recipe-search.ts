import type { Recipe } from "@/types/recipe";

/**
 * Free-text match over a recipe's titles and ingredient names in ALL languages
 * (case-insensitive substring). Empty query matches everything.
 */
export function recipeMatchesSearch(recipe: Recipe, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const haystack: string[] = [
    recipe.title_en,
    recipe.title_it ?? "",
    recipe.title_zh ?? "",
  ];
  for (const ing of recipe.ingredient_lines) {
    haystack.push(ing.name_en, ing.name_it ?? "", ing.name_zh ?? "");
  }
  return haystack.some((s) => s.toLowerCase().includes(q));
}
