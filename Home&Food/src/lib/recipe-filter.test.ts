import { describe, expect, it } from "vitest";
import { filterRecipes, tagCategoryIndex } from "./recipe-filter";
import type { Recipe, Tag, TagCategory } from "@/types/recipe";

/**
 * TST-013 — REQ-002 (criterion 2, filter half) and REQ-005.
 *
 * These assertions are written BEFORE the extraction and are not edited by it.
 * They pin the library's existing filter semantics (OR within a category, AND
 * across categories, untagged only under « All ») so the refactor cannot quietly
 * change what the recipes screen shows.
 */

function tag(id: string, category: TagCategory): Tag {
  return { id, category, label_en: id, label_it: id, label_zh: id } as Tag;
}

function recipe(id: string, title: string, tags: Tag[]): Recipe {
  return {
    id,
    title_en: title,
    title_it: title,
    title_zh: title,
    steps_en: "",
    steps_it: "",
    steps_zh: "",
    created_at: "",
    updated_at: "",
    household_id: "h1",
    ingredient_lines: [],
    photos: [],
    tags,
  } as Recipe;
}

const VEG = tag("t-veg", "diet");
const VEGAN = tag("t-vegan", "diet");
const QUICK = tag("t-quick", "time_investment");
const ITALIAN = tag("t-italian", "cuisine");
const CHINESE = tag("t-chinese", "cuisine");

const pesto = recipe("r1", "Pesto Pasta", [VEG, QUICK, ITALIAN]);
const linguine = recipe("r2", "Zesty Garlic & Herb Linguine", [VEG, QUICK, ITALIAN]);
const mapo = recipe("r3", "Mapo Tofu", [VEGAN, QUICK, CHINESE]);
const stew = recipe("r4", "Beef Stew", [ITALIAN]);
const untagged = recipe("r5", "Mystery Dish", []);

const all = [pesto, linguine, mapo, stew, untagged];

/** The catalogue the filter is given; every fixture tag is selectable. */
const tagIndex = tagCategoryIndex([VEG, QUICK, ITALIAN, VEGAN, CHINESE]);

describe("filterRecipes — existing library semantics", () => {
  it("TST-013 — returns every recipe when nothing is selected, untagged included", () => {
    expect(filterRecipes(all, new Set(), tagIndex).map((r) => r.id)).toEqual([
      "r1", "r2", "r3", "r4", "r5",
    ]);
  });

  it("TST-013 — ORs within one category: Italian + Chinese keeps recipes carrying either", () => {
    const ids = filterRecipes(all, new Set([ITALIAN.id, CHINESE.id]), tagIndex).map((r) => r.id);
    expect(ids).toEqual(["r1", "r2", "r3", "r4"]);
  });

  it("TST-013 — ANDs across categories: Vegetarian + Quick narrows to recipes carrying both", () => {
    const ids = filterRecipes(all, new Set([VEG.id, QUICK.id]), tagIndex).map((r) => r.id);
    expect(ids).toEqual(["r1", "r2"]);
  });

  it("TST-013 — ANDs across categories: adding a cuisine keeps only the overlap", () => {
    const ids = filterRecipes(all, new Set([ITALIAN.id, VEG.id, QUICK.id]), tagIndex).map((r) => r.id);
    expect(ids).toEqual(["r1", "r2"]);
  });

  it("TST-013 — returns an empty list when no recipe carries every selected category", () => {
    const ids = filterRecipes(all, new Set([ITALIAN.id, VEGAN.id]), tagIndex).map((r) => r.id);
    expect(ids).toEqual([]);
  });

  it("TST-007 — hides an untagged recipe as soon as any tag is selected", () => {
    const ids = filterRecipes(all, new Set([ITALIAN.id]), tagIndex).map((r) => r.id);
    expect(ids).not.toContain("r5");
  });

  it("TST-013 — does not mutate the input list", () => {
    const before = all.map((r) => r.id);
    filterRecipes(all, new Set([VEG.id]), tagIndex);
    expect(all.map((r) => r.id)).toEqual(before);
  });
});