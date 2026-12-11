import type { Recipe, Tag, TagCategory } from "@/types/recipe";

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
 * - **Every selected tag contributes a constraint** — the groups are built from
 *   the **tag catalogue**, not from the tags the candidates happen to carry. A
 *   selected tag no candidate carries narrows the list to empty instead of being
 *   silently ignored and returning something wider than asked
 *   (REQ-002 criterion 11 / DEC-012).
 *
 * Extracted from `pages/RecipesPage` (DES-001); the catalogue-driven grouping is
 * DES-007, which also deleted the private duplicate that had grown inside
 * `components/planner/RecipePicker`.
 */

/** A selected tag id → its category, taken from the tag catalogue. */
export type TagCategoryIndex = ReadonlyMap<string, TagCategory>;

/**
 * Index the tag catalogue so a selected tag's category is known **without**
 * consulting the candidate recipes — the whole point of DES-007.
 */
export function tagCategoryIndex(tags: readonly Tag[]): TagCategoryIndex {
  const index = new Map<string, TagCategory>();
  for (const tag of tags) index.set(tag.id, tag.category as TagCategory);
  return index;
}

export function filterRecipes(
  recipes: Recipe[],
  selected: Set<string>,
  index: TagCategoryIndex,
): Recipe[] {
  if (selected.size === 0) return recipes;
  const selectedByCat = new Map<TagCategory, Set<string>>();
  const add = (cat: TagCategory, id: string) => {
    if (!selectedByCat.has(cat)) selectedByCat.set(cat, new Set());
    selectedByCat.get(cat)!.add(id);
  };
  for (const id of selected) {
    const known = index.get(id);
    if (known) {
      add(known, id);
      continue;
    }
    // The catalogue does not know this id — a stale selection, or a catalogue
    // that has not loaded. Fall back to the candidates so the filter can never
    // silently widen (RVW-221): if nothing carries it, nothing matches.
    const cats = new Set<TagCategory>();
    for (const r of recipes) {
      for (const t of r.tags) if (t.id === id) cats.add(t.category as TagCategory);
    }
    if (cats.size === 0) return [];
    for (const cat of cats) add(cat, id);
  }
  return recipes.filter((r) => {
    const ids = new Set(r.tags.map((t) => t.id));
    for (const catIds of selectedByCat.values()) {
      if (![...catIds].some((id) => ids.has(id))) return false;
    }
    return true;
  });
}
