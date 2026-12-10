import { useMutation, useQueryClient } from "@tanstack/react-query";
import { db } from "@/lib/db";
import { removeRecipePhoto } from "@/lib/storage";

export type IngredientInput = {
  name_en: string;
  name_it: string | null;
  name_zh: string | null;
  quantity: number | null;
  unit: string | null;
};

export type RecipeFormData = {
  title_en: string;
  title_it: string | null;
  title_zh: string | null;
  steps_en: string;
  steps_it: string | null;
  steps_zh: string | null;
  ingredients: IngredientInput[];
  tagIds: string[];
  photoUrls: string[];
};

function recipeRow(form: RecipeFormData) {
  return {
    title_en: form.title_en.trim(),
    title_it: form.title_it?.trim() || null,
    title_zh: form.title_zh?.trim() || null,
    steps_en: form.steps_en.trim(),
    steps_it: form.steps_it?.trim() || null,
    steps_zh: form.steps_zh?.trim() || null,
  };
}

async function insertChildren(recipeId: string, form: RecipeFormData) {
  if (form.ingredients.length) {
    const rows = form.ingredients.map((ing, i) => ({
      recipe_id: recipeId,
      sort_order: i,
      quantity: ing.quantity,
      unit: ing.unit?.trim() || null,
      name_en: ing.name_en.trim(),
      name_it: ing.name_it?.trim() || null,
      name_zh: ing.name_zh?.trim() || null,
    }));
    const { error } = await db.from("ingredient_lines").insert(rows);
    if (error) throw error;
  }
  if (form.tagIds.length) {
    const rows = form.tagIds.map((tag_id) => ({ recipe_id: recipeId, tag_id }));
    const { error } = await db.from("recipe_tags").insert(rows);
    if (error) throw error;
  }
  if (form.photoUrls.length) {
    const rows = form.photoUrls.map((url, i) => ({
      recipe_id: recipeId,
      url,
      sort_order: i,
    }));
    const { error } = await db.from("recipe_photos").insert(rows);
    if (error) throw error;
  }
}

export function useCreateRecipe() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (form: RecipeFormData) => {
      const { data, error } = await db
        .from("recipes")
        .insert(recipeRow(form))
        .select("id")
        .single();
      if (error) throw error;
      await insertChildren(data.id, form);
      return data.id as string;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["recipes"] }),
  });
}

export function useUpdateRecipe() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      id: string;
      form: RecipeFormData;
      removedPhotoUrls: string[];
    }) => {
      const { id, form, removedPhotoUrls } = args;
      const { error: upErr } = await db
        .from("recipes")
        .update(recipeRow(form))
        .eq("id", id);
      if (upErr) throw upErr;

      // Replace children wholesale (household scale — no concurrency concerns).
      for (const table of [
        "ingredient_lines",
        "recipe_tags",
        "recipe_photos",
      ] as const) {
        const { error } = await db.from(table).delete().eq("recipe_id", id);
        if (error) throw error;
      }
      await insertChildren(id, form);

      // Clean up storage for photos the user removed (best-effort).
      await Promise.all(removedPhotoUrls.map((u) => removeRecipePhoto(u)));
      return id;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["recipes"] }),
  });
}

export function useDeleteRecipe() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      // Grab uploaded photo URLs first so we can clean storage after the row goes.
      const { data: photos } = await db
        .from("recipe_photos")
        .select("url")
        .eq("recipe_id", id);

      // Deleting the recipe cascades to children; plan_slots.recipe_id is set
      // to NULL by the FK (slot row is preserved, never auto-reassigned).
      const { error } = await db.from("recipes").delete().eq("id", id);
      if (error) throw error;

      await Promise.all((photos ?? []).map((p) => removeRecipePhoto(p.url)));
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["recipes"] }).then(() =>
        qc.invalidateQueries({ queryKey: ["plan"] }),
      ),
  });
}

/** How many planned meals currently use this recipe (for the delete warning). */
export async function countPlanSlotsForRecipe(recipeId: string): Promise<number> {
  const { count, error } = await db
    .from("plan_slot_recipes")
    .select("id", { count: "exact", head: true })
    .eq("recipe_id", recipeId);
  if (error) throw error;
  return count ?? 0;
}
