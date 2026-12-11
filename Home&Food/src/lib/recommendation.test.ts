import { describe, expect, expectTypeOf, it } from "vitest";
import { missingIngredients, recommendDinner, type RecommendInput } from "./recommendation";
import { pantryKey } from "./ingredients";
import type { IngredientLine, Recipe, Tag, TagCategory } from "@/types/recipe";

/**
 * Table-driven proof of the recommendation engine (REQ-002 criteria 3–9,
 * REQ-101). Every case below is a number or a name taken from the project
 * card, not an approximation of it.
 */

function tag(id: string, category: TagCategory): Tag {
  return { id, category, label_en: id, label_it: id, label_zh: id } as Tag;
}

let lineSeq = 0;
function ing(name: string, nameIt?: string): IngredientLine {
  lineSeq += 1;
  return {
    id: `l${lineSeq}`,
    recipe_id: "r",
    sort_order: lineSeq,
    quantity: null,
    unit: null,
    name_en: name,
    name_it: nameIt ?? null,
    name_zh: null,
  } as IngredientLine;
}

function recipe(
  id: string,
  titleEn: string,
  lines: IngredientLine[],
  opts: { titleIt?: string; tags?: Tag[] } = {},
): Recipe {
  return {
    id,
    title_en: titleEn,
    title_it: opts.titleIt ?? titleEn,
    title_zh: null,
    steps_en: "",
    steps_it: null,
    steps_zh: null,
    created_at: "",
    updated_at: "",
    household_id: "h1",
    ingredient_lines: lines,
    photos: [],
    tags: opts.tags ?? [],
  } as Recipe;
}

function pantry(...names: string[]): Set<string> {
  return new Set(names.map((n) => pantryKey(n)));
}

function input(over: Partial<RecommendInput>): RecommendInput {
  return { recipes: [], selected: new Set(), pantryKeys: new Set(), lang: "en", tags: [], ...over };
}

const cardPantry = pantry("silken tofu", "spring onions", "doubanjiang", "white rice", "onion");

const mapoTofu = recipe(
  "mapo",
  "Mapo Tofu",
  [ing("Silken tofu"), ing("Doubanjiang"), ing("Scallions"), ing("Sichuan pepper")],
  { tags: [tag("t-veg", "diet")] },
);

const ratatouille = recipe(
  "rat",
  "Rustic Ratatouille",
  [ing("Onion"), ing("Courgette"), ing("Aubergine"), ing("Tomato")],
  { tags: [tag("t-veg", "diet")] },
);

describe("missingIngredients", () => {
  it("TST-010 — counts the card's Mapo tofu as exactly 1 missing", () => {
    expect(missingIngredients(mapoTofu, cardPantry)).toEqual(["Sichuan pepper"]);
  });

  it("TST-010 — counts the card's ratatouille as exactly 3 missing", () => {
    expect(missingIngredients(ratatouille, cardPantry)).toHaveLength(3);
  });

  it("TST-001 — matches scallions to spring onions through the canonical key (criterion 5)", () => {
    const withPepper = pantry("silken tofu", "spring onions", "doubanjiang", "white rice", "onion", "Sichuan pepper");
    expect(missingIngredients(mapoTofu, withPepper)).toEqual([]);
  });

  it("TST-001 — returns display text, not canonical keys", () => {
    const r = recipe("x", "X", [ing("Sichuan pepper")]);
    expect(missingIngredients(r, new Set())).toContain("Sichuan pepper");
  });

  it("TST-001 — ignores empty ingredient names instead of counting them", () => {
    const r = recipe("x", "X", [ing(""), ing("Salt")]);
    expect(missingIngredients(r, new Set())).toEqual(["Salt"]);
  });
});

describe("recommendDinner — ranking", () => {
  it("TST-009 — puts a zero-missing recipe ahead of any recipe with missing items (criterion 3)", () => {
    const ready = recipe("a", "A Ready Dish", [ing("Onion")]);
    const out = recommendDinner(input({ recipes: [mapoTofu, ready], pantryKeys: cardPantry }));
    expect(out[0].recipe.id).toBe("a");
    expect(out[0].missingCount).toBe(0);
  });

  it("TST-010 — orders by fewest missing: Mapo tofu (1) before ratatouille (3) (criterion 1)", () => {
    const out = recommendDinner(input({ recipes: [ratatouille, mapoTofu], pantryKeys: cardPantry }));
    expect(out.map((e) => e.recipe.id)).toEqual(["mapo", "rat"]);
    expect(out.map((e) => e.missingCount)).toEqual([1, 3]);
  });

  it("TST-010 — orders a multi-element library by missing count, not by luck (RVW-046 regression)", () => {
    // Sprint 1's fix for RVW-046 dropped the parentheses around the id tie-break. Because
    // `?:` binds looser than `||`, the comparator returned -1 for EVERY pair whose
    // missing-count differed, so the array was left unsorted — and the 1–2 element cases
    // above passed by accident. Four distinct missing counts make the comparator's
    // inconsistency impossible to hide.
    const zero = recipe("z0", "Zero", [ing("Onion")]);
    const one = recipe("z1", "One", [ing("Onion"), ing("Chili")]);
    const two = recipe("z2", "Two", [ing("Onion"), ing("Chili"), ing("Tofu")]);
    const three = recipe("z3", "Three", [ing("Onion"), ing("Chili"), ing("Tofu"), ing("Rice")]);
    const out = recommendDinner(input({ recipes: [three, one, two, zero], pantryKeys: pantry("onion") }));
    expect(out.map((e) => e.missingCount)).toEqual([0, 1, 2, 3]);
    expect(out.map((e) => e.recipe.id)).toEqual(["z0", "z1", "z2", "z3"]);
  });

  it("TST-002 — breaks ties alphabetically on the displayed English name (criterion 6)", () => {
    const z = recipe("z", "Zucchini Bake", [ing("Onion")]);
    const a = recipe("a", "Apple Bake", [ing("Onion")]);
    const out = recommendDinner(input({ recipes: [z, a], pantryKeys: cardPantry }));
    expect(out.map((e) => e.recipe.title_en)).toEqual(["Apple Bake", "Zucchini Bake"]);
  });

  it("TST-003 — breaks ties on the displayed Italian name when the language is it (DES-003)", () => {
    const z = recipe("z", "Zuppa", [ing("Onion")], { titleIt: "Zuppa" });
    const a = recipe("a", "Duck", [ing("Onion")], { titleIt: "Anatra" });
    const out = recommendDinner(input({ recipes: [z, a], pantryKeys: cardPantry, lang: "it" }));
    expect(out.map((e) => e.recipe.title_it)).toEqual(["Anatra", "Zuppa"]);
  });

  it("TST-008 — caps at 10 when 12 match (criterion 4)", () => {
    const recipes = Array.from({ length: 12 }, (_, i) => recipe(`r${i}`, `Dish ${i}`, [ing("Onion")]));
    const out = recommendDinner(input({ recipes, pantryKeys: cardPantry }));
    expect(out).toHaveLength(10);
  });

  it("TST-008 — returns all 7 when only 7 match (criterion 4)", () => {
    const recipes = Array.from({ length: 7 }, (_, i) => recipe(`r${i}`, `Dish ${i}`, [ing("Onion")]));
    const out = recommendDinner(input({ recipes, pantryKeys: cardPantry }));
    expect(out).toHaveLength(7);
  });

  it("TST-009 — ranks nothing as cookable when the pantry is empty (boundary)", () => {
    const out = recommendDinner(input({ recipes: [mapoTofu, ratatouille], pantryKeys: new Set() }));
    expect(out.every((e) => e.missingCount > 0)).toBe(true);
  });
});

describe("recommendDinner — freshness and isolation", () => {
  it("TST-005 — recomputes from the pantry it is given, with no state kept between calls (criterion 8)", () => {
    const before = recommendDinner(input({ recipes: [mapoTofu], pantryKeys: pantry("silken tofu") }));
    const after = recommendDinner(
      input({ recipes: [mapoTofu], pantryKeys: pantry("silken tofu", "spring onions", "doubanjiang", "Sichuan pepper") }),
    );
    expect(before[0].missingCount).toBe(3);
    expect(after[0].missingCount).toBe(0);
  });

  it("TST-006 — leaves the caller's pantry untouched (criterion 9)", () => {
    // RVW-070: calling the function twice and comparing was tautological — a cache
    // would pass it. The real property is that the INPUT is not mutated and the
    // result depends only on it.
    const pantrySet = pantry("silken tofu", "spring onions", "doubanjiang", "white rice", "onion");
    const before = [...pantrySet].sort();
    const out = recommendDinner(input({ recipes: [ratatouille, mapoTofu], pantryKeys: pantrySet }));
    expect([...pantrySet].sort()).toEqual(before);
    expect(out.map((e) => e.recipe.id)).toEqual(["mapo", "rat"]);
    expect(out[0].missingCount).toBe(1);
  });

  it("TST-004 — accepts no shopping-list input at all (criterion 7)", () => {
    // Asserted at the type level: adding a shopping-list parameter would fail
    // compilation here, whereas the previous version only inspected a test helper.
    expectTypeOf<keyof RecommendInput>().toEqualTypeOf<
      "recipes" | "selected" | "pantryKeys" | "lang" | "tags" | "limit"
    >();
  });

  it("TST-017 — counts two synonyms of one ingredient once, not twice (RVW-040)", () => {
    const r = recipe("syn", "Synonym Dish", [ing("Scallions"), ing("Spring onions")]);
    expect(missingIngredients(r, new Set())).toHaveLength(1);
  });

  it("TST-016 — never recommends a recipe that has no ingredient lines (RVW-044)", () => {
    const empty = recipe("empty", "Empty Recipe", []);
    const out = recommendDinner(input({ recipes: [empty, mapoTofu], pantryKeys: new Set() }));
    expect(out.map((e) => e.recipe.id)).not.toContain("empty");
  });

  it("TST-015 — reports missing ingredient names in the active language (RVW-041)", () => {
    const r = recipe("it", "Dish", [ing("Sichuan pepper", "Pepe del Sichuan")]);
    expect(missingIngredients(r, new Set(), "it")).toEqual(["Pepe del Sichuan"]);
  });
});
