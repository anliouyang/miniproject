import type { Tables } from "@/types/database";

export type TagCategory = "cuisine" | "diet" | "time_investment" | "meal_type";

export type Tag = Tables<"tags">;
export type IngredientLine = Tables<"ingredient_lines">;
export type RecipePhoto = Tables<"recipe_photos">;

/** A recipe with its joined children, flattened for the UI. */
export type Recipe = Tables<"recipes"> & {
  ingredient_lines: IngredientLine[];
  photos: RecipePhoto[];
  tags: Tag[];
};
