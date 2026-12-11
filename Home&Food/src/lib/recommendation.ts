import { pickField, type Lang } from "@/lib/pick-lang";
import { pantryKey } from "@/lib/ingredients";
import { filterRecipes, tagCategoryIndex } from "@/lib/recipe-filter";
import type { Recipe, Tag } from "@/types/recipe";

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
  /** The tag catalogue — a selected tag's category is read from here (DES-007). */
  tags: readonly Tag[];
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

/** One missing ingredient, carrying its canonical identity and its names. */
export type MissingIngredient = {
  /** The canonical identity, `pantryKey(name_en)` — what a write path persists. */
  key: string;
  name_en: string;
  name_it: string | null;
  name_zh: string | null;
};

/**
 * Ingredients of `recipe` whose canonical key is absent from the pantry, one
 * entry per canonical key.
 *
 * The entry carries the canonical `key` **and** the line's names. The key is the
 * identity; the names exist to render a row. A write path builds its upsert from
 * `key` directly rather than mapping display text back to a line, so two
 * ingredients that happen to render identically in the active language never
 * collapse onto one row (RVW-091).
 */
export function missingIngredientKeys(
  recipe: Recipe,
  pantryKeys: Set<string>,
): MissingIngredient[] {
  // Dedupe on the CANONICAL KEY, not the displayed string. Two lines that fold to
  // one key ("Scallions" + "Spring onions") are one thing to buy; keying on the
  // display text counted them twice and corrupted the sort (RVW-040).
  const seen = new Set<string>();
  const missing: MissingIngredient[] = [];
  for (const line of recipe.ingredient_lines) {
    const name_en = (line.name_en ?? "").trim();
    if (!name_en) continue;
    const key = pantryKey(name_en);
    if (pantryKeys.has(key)) continue;
    if (seen.has(key)) continue;
    seen.add(key);
    missing.push({ key, name_en, name_it: line.name_it, name_zh: line.name_zh });
  }
  return missing;
}

/**
 * Ingredients of `recipe` whose canonical key is absent from the pantry, as
 * DISPLAY text in `lang`.
 *
 * `missing` carries DISPLAY text, never keys — it exists to be rendered. A write
 * path must use `missingIngredientKeys` rather than persisting these strings.
 */
export function missingIngredients(
  recipe: Recipe,
  pantryKeys: Set<string>,
  lang: Lang = "en",
): string[] {
  return missingIngredientKeys(recipe, pantryKeys).map((entry) =>
    ingredientName(entry, lang),
  );
}

/**
 * Filter → count → rank → cap.
 *
 * Ordering: fewest missing first, zero first; ties broken on the displayed name
 * for the active language, then the English name, then the id, so the order is
 * always total and stable (DES-003).
 */
export function recommendDinner(input: RecommendInput): Recommendation[] {
  const { recipes, selected, pantryKeys, lang, tags, limit = DEFAULT_LIMIT } = input;

  const entries: Recommendation[] = filterRecipes(recipes, selected, tagCategoryIndex(tags))
    // A recipe with no ingredient lines cannot be cooked. Counting it as
    // "0 missing" would rank it first and call it ready (RVW-044).
    .filter((recipe) => recipe.ingredient_lines.length > 0)
    .map((recipe) => {
      const missing = missingIngredients(recipe, pantryKeys, lang);
      return { recipe, missing, missingCount: missing.length };
    });

  // Decorate once (RVW-046): display names and the collator are resolved per entry,
  // not twice per comparison.
  const collator = new Intl.Collator(lang, { sensitivity: "base" });
  const keyed = entries.map((entry) => ({ entry, shown: displayName(entry.recipe, lang) }));
  keyed.sort(
    (a, b) =>
      a.entry.missingCount - b.entry.missingCount ||
      collator.compare(a.shown, b.shown) ||
      a.entry.recipe.title_en.localeCompare(b.entry.recipe.title_en, "en") ||
      // Locale-free comparison: determinism must not depend on the runtime ICU (RVW-038).
      // Parenthesised deliberately: `?:` binds looser than `||`, so without the parens the
      // whole chain above becomes the conditional's test and the comparator is inconsistent
      // for every pair whose missing-count differs — the array is then left unsorted
      // (sprint-1 RVW-046 regression; caught by TASK-003's acceptance tests, fixed here).
      (a.entry.recipe.id < b.entry.recipe.id ? -1 : a.entry.recipe.id > b.entry.recipe.id ? 1 : 0),
  );

  const ranked = keyed.map((k) => k.entry);
  const cap = limit > 0 ? limit : DEFAULT_LIMIT;
  return ranked.length > cap ? ranked.slice(0, cap) : ranked;
}