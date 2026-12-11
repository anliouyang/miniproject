import { describe, expect, it } from "vitest";
import { filterRecipes, tagCategoryIndex } from "@/lib/recipe-filter";
import type { Recipe, Tag } from "@/types/recipe";

/**
 * TST-065 / TST-066 — the filter narrows from the tag catalogue (TASK-016; REQ-002 criterion 11).
 *
 * The defect (RVW-043/048/049/050): `filterRecipes` built its per-category
 * constraint groups only from tags present on the **candidate recipes**, so a
 * selected tag nobody carries contributed no constraint and the result came back
 * **wider than asked** — the user filters and sees more than they selected.
 *
 * Written acceptance-test-first (ATDD, DES-007/DEC-012): both cases fail before
 * the fix. `tagCategoryIndex` does not exist yet, and the current two-argument
 * `filterRecipes` ignores the catalogue entirely.
 */

const CATALOGUE: Tag[] = [
  { id: "vegan", category: "diet", household_id: "h1", label_en: "Vegan", label_it: "Vegano", label_zh: "纯素" },
  { id: "vegetarian", category: "diet", household_id: "h1", label_en: "Vegetarian", label_it: "Vegetariano", label_zh: "素食" },
  { id: "chinese", category: "cuisine", household_id: "h1", label_en: "Chinese", label_it: "Cinese", label_zh: "中餐" },
  { id: "quick", category: "time_investment", household_id: "h1", label_en: "Quick", label_it: "Veloce", label_zh: "快手" },
];

const byId = (id: string): Tag =>
  CATALOGUE.find((t) => t.id === id) as Tag;

const recipe = (id: string, tagIds: string[]): Recipe =>
  ({
    id,
    title_en: id,
    title_it: null,
    title_zh: null,
    steps_en: "",
    steps_it: null,
    steps_zh: null,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    tags: tagIds.map(byId),
    ingredient_lines: [],
  }) as unknown as Recipe;

/** One recipe: Vegetarian + Quick. It carries neither Vegan nor Chinese. */
const RECIPES: Recipe[] = [recipe("r-veg", ["vegetarian", "quick"])];

const index = tagCategoryIndex(CATALOGUE);

describe("the filter narrows from the tag catalogue (TASK-016; REQ-002 criterion 11)", () => {
  it("TST-065 — a selected tag no candidate carries returns an empty list (REQ-002 criterion 11)", () => {
    expect(filterRecipes(RECIPES, new Set(["vegan"]), index)).toEqual([]);
  });

  it("TST-065 — a second selected tag in the same category keeps the list alive (OR within a category)", () => {
    const tags = new Set(["vegan", "vegetarian"]);
    expect(filterRecipes(RECIPES, tags, index).map((r) => r.id)).toEqual(["r-veg"]);
  });

  it("TST-066 — the constraint groups come from the catalogue, so cross-category AND holds even when a candidate lacks the tag", () => {
    // Vegetarian (carried) AND Chinese (catalogue tag no candidate carries) → empty.
    const tags = new Set(["vegetarian", "chinese"]);
    expect(filterRecipes(RECIPES, tags, index)).toEqual([]);

    // A category that is not selected still constrains nothing.
    expect(filterRecipes(RECIPES, new Set(["vegetarian"]), index).map((r) => r.id)).toEqual([
      "r-veg",
    ]);
  });

  it("an empty selection returns everything, unchanged", () => {
    expect(filterRecipes(RECIPES, new Set<string>(), index)).toEqual(RECIPES);
  });
});
