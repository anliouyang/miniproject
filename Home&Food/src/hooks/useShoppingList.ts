import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { db } from "@/lib/db";
import {
  regenerateShoppingList,
  dismissIngredient,
  undismissIngredients,
} from "@/lib/shopping-list";
import { buildNameColumns } from "@/hooks/usePantry";
import { fetchCategories } from "@/hooks/useCategories";
import { resolveCategoryId, pantryKey } from "@/lib/ingredients";
import type { Lang } from "@/lib/pick-lang";
import type { Tables } from "@/types/database";

export type ShoppingItem = Tables<"shopping_list_items">;

async function fetchItems(): Promise<ShoppingItem[]> {
  const { data, error } = await db
    .from("shopping_list_items")
    .select("*")
    .order("created_at");
  if (error) throw error;
  return data;
}

export function useShoppingList() {
  return useQuery({ queryKey: ["shopping"], queryFn: fetchItems });
}

/** Force a regeneration (used when the Shopping List page opens). */
export function useRegenerateShoppingList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: regenerateShoppingList,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["shopping"] }),
  });
}

export function useShoppingMutations() {
  const qc = useQueryClient();
  const invalidateShopping = () =>
    qc.invalidateQueries({ queryKey: ["shopping"] });
  const invalidateBoth = async () => {
    await qc.invalidateQueries({ queryKey: ["shopping"] });
    await qc.invalidateQueries({ queryKey: ["pantry"] });
  };

  // Checking an item (marking it bought) also adds it to the Pantry in the
  // matching category, carrying its translations across. The id of any pantry
  // row this created comes back so undo can take it out again — an item that
  // was already stocked must not be removed by undoing the tick.
  const toggle = useMutation({
    mutationFn: async (item: ShoppingItem) => {
      const nowChecked = !item.checked;
      const { error } = await db
        .from("shopping_list_items")
        .update({ checked: nowChecked })
        .eq("id", item.id);
      if (error) throw error;
      if (!nowChecked) return { pantryItemId: null };

      const categories = item.category_id ? [] : await fetchCategories();
      const { data, error: pErr } = await db
        .from("pantry_items")
        .insert({
          name_en: item.name_en,
          name_it: item.name_it,
          name_zh: item.name_zh,
          category_id: resolveCategoryId(
            item.category_id,
            item.name_en,
            categories,
          ),
        })
        .select("id")
        .maybeSingle();
      if (pErr && pErr.code !== "23505") throw pErr; // dup → already stocked
      return { pantryItemId: data?.id ?? null };
    },
    onSuccess: invalidateBoth,
  });

  const addManual = useMutation({
    mutationFn: async (args: {
      name: string;
      category_id: string | null;
      lang: Lang;
      quantity?: number | null;
      unit?: string | null;
    }) => {
      if (!args.name.trim()) throw new Error("empty");
      const names = await buildNameColumns(args.name, args.lang);
      const categories = args.category_id ? [] : await fetchCategories();
      const { data, error } = await db
        .from("shopping_list_items")
        .insert({
          source: "manual",
          ...names,
          // One identity governs the table (DEC-009): a manual row carries the
          // same canonical key the auto and add-missing paths write, so the
          // unique index folds the three paths onto one line per ingredient.
          item_key: pantryKey(names.name_en),
          category_id: resolveCategoryId(
            args.category_id,
            names.name_en,
            categories,
          ),
          quantity: args.quantity ?? null,
          unit: args.unit ?? null,
          checked: false,
        })
        .select("id")
        .single();
      if (error) throw error;
      return data.id;
    },
    onSuccess: invalidateShopping,
  });

  /** Renaming edits only the current language's column. */
  const rename = useMutation({
    mutationFn: async (args: { id: string; name: string; lang: Lang }) => {
      const value = args.name.trim();
      if (!value) throw new Error("empty");
      // Renaming the English name moves the row's canonical identity with it
      // (DEC-009) — otherwise a re-typed ingredient would stop colliding with
      // the auto/add-missing rows for the same thing and duplicate reappears.
      const patch =
        args.lang === "en"
          ? { name_en: value, item_key: pantryKey(value) }
          : args.lang === "it"
            ? { name_it: value }
            : { name_zh: value };
      const { error } = await db
        .from("shopping_list_items")
        .update(patch)
        .eq("id", args.id);
      if (error) throw error;
    },
    onSuccess: invalidateShopping,
  });

  const setCategory = useMutation({
    mutationFn: async (args: { id: string; category_id: string | null }) => {
      const { error } = await db
        .from("shopping_list_items")
        .update({ category_id: args.category_id })
        .eq("id", args.id);
      if (error) throw error;
    },
    onSuccess: invalidateShopping,
  });

  // Manual removal works on any item. Does NOT add to pantry.
  const remove = useMutation({
    mutationFn: async (id: string) => {
      // Read the row first: taking an auto row off the list has to be
      // remembered, or the next regeneration simply puts it back.
      const { data: row } = await db
        .from("shopping_list_items")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      const { error } = await db
        .from("shopping_list_items")
        .delete()
        .eq("id", id);
      if (error) throw error;

      if (row?.source === "auto") await dismissIngredient(row.name_en);
    },
    onSuccess: invalidateShopping,
  });

  // "Done": clear all checked rows (pantry already synced on check). The rows
  // come back so the whole sweep can be undone in one press.
  const clearChecked = useMutation({
    mutationFn: async () => {
      const { data, error } = await db
        .from("shopping_list_items")
        .delete()
        .eq("checked", true)
        .select("*");
      if (error) throw error;
      return (data ?? []) as ShoppingItem[];
    },
    onSuccess: invalidateShopping,
  });

  /**
   * Empty the list, ticked or not. Auto rows are dismissed on the way out for
   * the same reason removing one by hand does it — otherwise the regeneration
   * that runs when this page next opens would put them all straight back.
   */
  const clearAll = useMutation({
    mutationFn: async () => {
      const { data, error } = await db
        .from("shopping_list_items")
        .delete()
        .select("*");
      if (error) throw error;
      const rows = (data ?? []) as ShoppingItem[];
      for (const row of rows) {
        if (row.source === "auto") await dismissIngredient(row.name_en);
      }
      return rows;
    },
    onSuccess: invalidateShopping,
  });

  /** Put deleted rows back exactly as they were (undo). */
  const restore = useMutation({
    mutationFn: async (rows: ShoppingItem[]) => {
      if (!rows.length) return;
      const { error } = await db.from("shopping_list_items").upsert(rows);
      if (error) throw error;
      // Undoing a removal means the user wants it after all.
      await undismissIngredients(rows);
    },
    onSuccess: invalidateShopping,
  });

  /**
   * Tick (or clear) every row at once. Checking stocks the pantry exactly as
   * ticking one row does, so the ids of any pantry rows this created come back
   * for undo — rows that were already stocked must not be removed by undoing.
   */
  const setAllChecked = useMutation({
    mutationFn: async (checked: boolean) => {
      const { data: items, error } = await db
        .from("shopping_list_items")
        .select("*")
        .eq("checked", !checked);
      if (error) throw error;

      const changed = (items ?? []) as ShoppingItem[];
      if (!changed.length) return { changed, pantryItemIds: [] as string[] };

      const { error: upErr } = await db
        .from("shopping_list_items")
        .update({ checked })
        .eq("checked", !checked);
      if (upErr) throw upErr;

      if (!checked) return { changed, pantryItemIds: [] as string[] };

      const categories = await fetchCategories();
      const pantryItemIds: string[] = [];
      for (const item of changed) {
        const { data, error: pErr } = await db
          .from("pantry_items")
          .insert({
            name_en: item.name_en,
            name_it: item.name_it,
            name_zh: item.name_zh,
            category_id: resolveCategoryId(
              item.category_id,
              item.name_en,
              categories,
            ),
          })
          .select("id")
          .maybeSingle();
        if (pErr && pErr.code !== "23505") throw pErr; // dup → already stocked
        if (data?.id) pantryItemIds.push(data.id);
      }
      return { changed, pantryItemIds };
    },
    onSuccess: invalidateBoth,
  });

  return {
    toggle,
    setAllChecked,
    addManual,
    rename,
    setCategory,
    remove,
    clearChecked,
    clearAll,
    restore,
  };
}
