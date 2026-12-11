import { describe, expect, it } from "vitest";
import { filterRecipes, tagCategoryIndex } from "./recipe-filter";
import { recommendDinner } from "./recommendation";
import type { Recipe, Tag } from "@/types/recipe";
import ingredientLines from "../../backup/data/ingredient_lines.json";
import recipes from "../../backup/data/recipes.json";
import tags from "../../backup/data/tags.json";
import recipeTags from "../../backup/data/recipe_tags.json";

/**
 * TST-011, TST-012 and the data half of TST-036.
 *
 * These read the REAL seed files the app bundles, not hand-built fixtures.
 * REQ-004 was previously marked "verified in sprint 1" while no test touched
 * the data at all (RVW-030) — that claim is now backed by assertions.
 */

type SeedTag = { id: string; category: string; label_en: string };
type Row = { recipe_id: string; tag_id: string };

const CATEGORIES = ["cuisine", "diet", "time_investment", "meal_type"] as const;
const tagById = new Map((tags as SeedTag[]).map((t) => [t.id, t]));
const links = recipeTags as Row[];

function tagsOf(recipeId: string): SeedTag[] {
  return links
    .filter((l) => l.recipe_id === recipeId)
    .map((l) => tagById.get(l.tag_id))
    .filter((t): t is SeedTag => Boolean(t));
}

describe("recipe tag data", () => {
  it("TST-011 — every recipe carries a tag in all four categories", () => {
    const incomplete = (recipes as { id: string; title_en: string }[]).filter((r) => {
      const carried = new Set(tagsOf(r.id).map((t) => t.category));
      return CATEGORIES.some((c) => !carried.has(c));
    });
    expect(incomplete.map((r) => r.title_en)).toEqual([]);
  });

  it("TST-012 — no tag id exists outside the known fourteen", () => {
    const unknown = links.filter((l) => !tagById.has(l.tag_id)).map((l) => l.tag_id);
    expect(unknown).toEqual([]);
    expect(new Set(links.map((l) => l.tag_id)).size).toBeLessThanOrEqual(14);
  });

  it("TST-012 — no duplicate (recipe_id, tag_id) pair", () => {
    const seen = new Set<string>();
    const dupes: string[] = [];
    for (const l of links) {
      const key = `${l.recipe_id}|${l.tag_id}`;
      if (seen.has(key)) dupes.push(key);
      seen.add(key);
    }
    expect(dupes).toEqual([]);
  });

  it("TST-018 — no recipe carries two diet tags (DEC-004 mutual exclusion)", () => {
    const offenders = (recipes as { id: string; title_en: string }[]).filter(
      (r) => tagsOf(r.id).filter((t) => t.category === "diet").length > 1,
    );
    expect(offenders.map((r) => r.title_en)).toEqual([]);
  });

  it("TST-018 — Vegetarian + Quick resolves to the card's two named recipes", () => {
    const vegetarian = (tags as SeedTag[]).find((t) => t.label_en === "Vegetarian");
    const quick = (tags as SeedTag[]).find((t) => t.label_en === "Quick");
    const chinese = (tags as SeedTag[]).find((t) => t.label_en === "Chinese");
    expect(vegetarian && quick && chinese).toBeTruthy();

    const titleOf = new Map((recipes as { id: string; title_en: string }[]).map((r) => [r.id, r.title_en]));
    const both = new Set(
      links
        .filter((l) => l.tag_id === vegetarian!.id)
        .map((l) => l.recipe_id)
        .filter((rid) => links.some((l) => l.recipe_id === rid && l.tag_id === quick!.id)),
    );
    const titles = [...both].map((id) => titleOf.get(id));

    // Criterion 2, measured against the data rather than assumed.
    expect(titles).toContain("Pesto Pasta");
    expect(titles).toContain("Zesty Garlic & Herb Linguine");
    // Adding a third category that no Vegetarian+Quick recipe carries must empty it.
    const withChinese = [...both].filter((rid) =>
      links.some((l) => l.recipe_id === rid && l.tag_id === chinese!.id),
    );
    expect(withChinese).toEqual([]);
  });

  it("TST-018 — the real library filters and ranks through the product code (RVW-073)", () => {
    const rows = recipes as { id: string; title_en: string }[];
    const lines = ingredientLines as { recipe_id: string }[];
    const real = rows.map(
      (r) =>
        ({
          ...r,
          title_it: null,
          title_zh: null,
          steps_en: "",
          steps_it: null,
          steps_zh: null,
          created_at: "",
          updated_at: "",
          household_id: "h1",
          tags: tagsOf(r.id),
          photos: [],
          ingredient_lines: lines.filter((l) => l.recipe_id === r.id),
        }) as unknown as Recipe,
    );
    const vegetarian = (tags as SeedTag[]).find((t) => t.label_en === "Vegetarian")!;
    const quick = (tags as SeedTag[]).find((t) => t.label_en === "Quick")!;
    const chinese = (tags as SeedTag[]).find((t) => t.label_en === "Chinese")!;
    const tagIndex = tagCategoryIndex(tags as unknown as Tag[]);

    const filtered = filterRecipes(real, new Set([vegetarian.id, quick.id]), tagIndex);
    // Every returned recipe carries BOTH selected tags…
    for (const r of filtered) {
      const ids = r.tags.map((t) => t.id);
      expect(ids).toContain(vegetarian.id);
      expect(ids).toContain(quick.id);
    }
    // …and nothing carrying both was omitted.
    const expected = real.filter((r) => {
      const ids = r.tags.map((t) => t.id);
      return ids.includes(vegetarian.id) && ids.includes(quick.id);
    });
    expect(filtered.map((r) => r.id).sort()).toEqual(expected.map((r) => r.id).sort());
    // Adding a third category that none of them carries must empty the filter.
    expect(
      filterRecipes(real, new Set([vegetarian.id, quick.id, chinese.id]), tagIndex),
    ).toEqual([]);

    // The recommendation honours the same selection on the same data.
    const ranked = recommendDinner({ recipes: real, selected: new Set([quick.id]), pantryKeys: new Set(), lang: "en", tags: tags as unknown as Tag[] });
    expect(ranked.length).toBeGreaterThan(0);
    for (const e of ranked) expect(e.recipe.tags.map((t) => t.id)).toContain(quick.id);
  });
});
