import { pickField, type Lang } from "@/lib/pick-lang";
import { pantryKey } from "@/lib/ingredients";
import { filterRecipes } from "@/lib/recipe-filter";
import type { Recipe } from "@/types/recipe";

/**
 * The recommendation engine (DES-002).
 *
 * Composes the whole pipeline in one pure function — filter, count what is
 * missing, rank, cap — so the part most likely to be wrong is the part that is
 * tested, rather than the screen that happens to call it.
 *
 * It reads **only** what it is given. It never consults the shopping list and
 * keeps no state between calls: a ranking is always a function of the pantry
 * passed in, which is what makes « an outdated pantry » impossible (REQ-002
 * criteria 7 and 8).
 */

export type Recommendation = {
  recipe: Recipe;
  /** Display names of the ingredients the pantry does not cover. */
  missing: string[];
  missingCount: number;
};

export type RecommendInput = {
  recipes: Recipe[];
  selected: Set<string>;
  pantryKeys: Set<string>;
  lang: Lang;
  /** Applied only when more entries match than `limit` (REQ-002 criterion 4). */
  limit?: number;
};

const DEFAULT_LIMIT = 10;

/** The name a cook actually reads, per language. */
function displayName(recipe: Recipe, lang: Lang): string {
  const value = pickField(recipe, "title", lang);
  return value || recipe.title_en || recipe.id;
}

function ingredientName(
  line: { name_en: string; name_it: string | null; name_zh: string | null },
  lang: Lang,
): string {
  if (lang === "it") return line.name_it || line.name_en;
  if (lang === "zh") return line.name_zh || line.name_en;
  return line.name_en;
}

/**
 * Ingredients of `recipe` whose canonical key is absent from the pantry.
 *
 * `missing` carries DISPLAY text, never keys — it exists to be rendered. A write
 * path must re-derive its own keys rather than persisting these strings.
 */
export function missingIngredients(recipe: Recipe, pantryKeys: Set<string>): string[] {
  const seen = new Set<string>();
  const missing: string[] = [];
  for (const line of recipe.ingredient_lines) {
    const name = (line.name_en ?? "").trim();
    if (!name) continue;
    const key = pantryKey(name);
    if (pantryKeys.has(key)) continue;
    const shown = ingredientName(line, "en");
    if (seen.has(shown)) continue;
    seen.add(shown);
    missing.push(shown);
  }
  return missing;
}

/**
 * Filter → count → rank → cap.
 *
 * Ordering: fewest missing first, zero first; ties broken on the displayed name
 * for the active language, then the English name, then the id, so the order is
 * always total and stable (DES-003).
 */
export function recommendDinner(input: RecommendInput): Recommendation[] {
  const { recipes, selected, pantryKeys, lang, limit = DEFAULT_LIMIT } = input;

  const entries: Recommendation[] = filterRecipes(recipes, selected).map((recipe) => {
    const missing = missingIngredients(recipe, pantryKeys);
    return { recipe, missing, missingCount: missing.length };
  });

  entries.sort((a, b) => {
    if (a.missingCount !== b.missingCount) return a.missingCount - b.missingCount;
    const byDisplay = displayName(a.recipe, lang).localeCompare(displayName(b.recipe, lang), lang);
    if (byDisplay !== 0) return byDisplay;
    const byEnglish = a.recipe.title_en.localeCompare(b.recipe.title_en, "en");
    if (byEnglish !== 0) return byEnglish;
    return a.recipe.id.localeCompare(b.recipe.id);
  });

  return entries.length > limit ? entries.slice(0, limit) : entries;
}