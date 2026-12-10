import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { db } from "@/lib/db";
import { regenerateShoppingList } from "@/lib/shopping-list";
import { formatISO, addDays } from "@/lib/date";
import type { Tables } from "@/types/database";

export type MealType = "breakfast" | "lunch" | "dinner";
export const MAX_SLOT_RECIPES = 6;

/** One cook-home recipe in a slot, with its batch multiplier. */
export type SlotRecipe = { recipeId: string; servings: number };

/** A slot with its ordered cook-home recipes. */
export type PlanSlot = Tables<"plan_slots"> & { recipes: SlotRecipe[] };

type RawSlot = Tables<"plan_slots"> & {
  plan_slot_recipes: {
    recipe_id: string;
    sort_order: number;
    servings: number;
  }[];
};

async function fetchWeek(weekStart: Date): Promise<PlanSlot[]> {
  const from = formatISO(weekStart);
  const to = formatISO(addDays(weekStart, 6));
  const { data, error } = await db
    .from("plan_slots")
    .select("*, plan_slot_recipes(recipe_id, sort_order, servings)")
    .gte("date", from)
    .lte("date", to);
  if (error) throw error;
  return (data as RawSlot[]).map((s) => ({
    ...s,
    recipes: [...s.plan_slot_recipes]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((r) => ({ recipeId: r.recipe_id, servings: r.servings })),
  }));
}

export function usePlanner(weekStart: Date) {
  return useQuery({
    queryKey: ["plan", formatISO(weekStart)],
    queryFn: () => fetchWeek(weekStart),
  });
}

export type SlotInput = {
  date: string;
  meal_type: MealType;
  eat_out: boolean;
  takeaway: boolean;
  cook_home: boolean;
  recipes: SlotRecipe[];
};

export function usePlannerMutations() {
  const qc = useQueryClient();
  const after = async () => {
    await regenerateShoppingList();
    await qc.invalidateQueries({ queryKey: ["plan"] });
    await qc.invalidateQueries({ queryKey: ["shopping"] });
  };

  const deleteSlot = async (date: string, meal_type: MealType) => {
    // Cascade removes plan_slot_recipes.
    const { error } = await db
      .from("plan_slots")
      .delete()
      .eq("date", date)
      .eq("meal_type", meal_type);
    if (error) throw error;
  };

  const saveSlot = useMutation({
    mutationFn: async (input: SlotInput) => {
      const recipes = input.cook_home
        ? input.recipes.slice(0, MAX_SLOT_RECIPES)
        : [];
      const nothing =
        !input.eat_out && !input.takeaway && !input.cook_home;

      if (nothing) {
        await deleteSlot(input.date, input.meal_type);
        return;
      }

      // Upsert the slot row and get its id.
      const { data: slot, error } = await db
        .from("plan_slots")
        .upsert(
          {
            date: input.date,
            meal_type: input.meal_type,
            eat_out: input.eat_out,
            takeaway: input.takeaway,
            cook_home: input.cook_home,
          },
          { onConflict: "date,meal_type" },
        )
        .select("id")
        .single();
      if (error) throw error;

      // Sync the join table to exactly `recipeIds` (ordered).
      const { error: delErr } = await db
        .from("plan_slot_recipes")
        .delete()
        .eq("slot_id", slot.id);
      if (delErr) throw delErr;
      if (recipes.length) {
        const rows = recipes.map((r, i) => ({
          slot_id: slot.id,
          recipe_id: r.recipeId,
          sort_order: i,
          servings: Math.max(1, r.servings),
        }));
        const { error: insErr } = await db
          .from("plan_slot_recipes")
          .insert(rows);
        if (insErr) throw insErr;
      }
    },
    onSuccess: after,
  });

  const clearSlot = useMutation({
    mutationFn: (args: { date: string; meal_type: MealType }) =>
      deleteSlot(args.date, args.meal_type),
    onSuccess: after,
  });

  /**
   * Mark a meal cooked (or un-cook it) and take the ingredients the household
   * says are used up out of the pantry. A cooked slot stops feeding the auto
   * shopping list — you already bought and used those things.
   */
  const setCooked = useMutation({
    mutationFn: async (args: {
      slotId: string;
      cooked: boolean;
      /** `pantry_items.id`s to clear out. Empty is fine. */
      usedUpPantryIds?: string[];
    }) => {
      const { error } = await db
        .from("plan_slots")
        .update({ cooked_at: args.cooked ? new Date().toISOString() : null })
        .eq("id", args.slotId);
      if (error) throw error;

      if (args.usedUpPantryIds?.length) {
        const { error: pErr } = await db
          .from("pantry_items")
          .delete()
          .in("id", args.usedUpPantryIds);
        if (pErr) throw pErr;
      }
    },
    onSuccess: async () => {
      await after();
      await qc.invalidateQueries({ queryKey: ["pantry"] });
    },
  });

  /**
   * Empty the planner outright — every week, not just the one on screen.
   * The cascade takes `plan_slot_recipes` with it, and regenerating afterwards
   * drops the auto shopping rows those meals were feeding.
   */
  const clearAll = useMutation({
    mutationFn: async () => {
      const { data, error } = await db
        .from("plan_slots")
        .delete()
        .select("id");
      if (error) throw error;
      return data?.length ?? 0;
    },
    onSuccess: after,
  });

  return { saveSlot, clearSlot, setCooked, clearAll };
}

/** How many slots the planner is holding, for the "clear everything" prompt. */
export async function countPlanSlots(): Promise<number> {
  const { count, error } = await db
    .from("plan_slots")
    .select("id", { count: "exact", head: true });
  if (error) throw error;
  return count ?? 0;
}
