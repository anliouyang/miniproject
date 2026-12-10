import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/db";
import type { Recipe, Tag } from "@/types/recipe";

type RawRecipe = Omit<Recipe, "photos" | "tags"> & {
  recipe_photos: Recipe["photos"];
  recipe_tags: { tags: Tag | null }[];
};

/**
 * The library read: recipes joined with ingredient_lines, recipe_tags -> tags
 * and recipe_photos, in one pass.
 */
async function fetchRecipes(): Promise<Recipe[]> {
  const { data, error } = await db
    .from("recipes")
    .select(
      "*, ingredient_lines(*), recipe_tags(tags(*)), recipe_photos(*)",
    )
    .order("created_at", { ascending: true });

  if (error) throw error;

  return (data as unknown as RawRecipe[]).map((r) => ({
    ...r,
    ingredient_lines: [...r.ingredient_lines].sort(
      (a, b) => a.sort_order - b.sort_order,
    ),
    photos: [...r.recipe_photos].sort((a, b) => a.sort_order - b.sort_order),
    tags: r.recipe_tags
      .map((rt) => rt.tags)
      .filter((t): t is Tag => t != null),
  }));
}

export function useRecipes() {
  return useQuery({
    queryKey: ["recipes"],
    queryFn: fetchRecipes,
    staleTime: 1000 * 60 * 5,
  });
}
