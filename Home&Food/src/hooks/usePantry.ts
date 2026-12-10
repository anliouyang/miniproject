import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { db } from "@/lib/db";
import { regenerateShoppingList } from "@/lib/shopping-list";
import { translateText } from "@/lib/translate";
import { resolveCategoryId } from "@/lib/ingredients";
import { fetchCategories } from "@/hooks/useCategories";
import type { Lang } from "@/lib/pick-lang";
import type { Tables, TablesInsert } from "@/types/database";

export type PantryItem = Tables<"pantry_items">;

async function fetchPantry(): Promise<PantryItem[]> {
  const { data, error } = await db
    .from("pantry_items")
    .select("*")
    .order("name_en");
  if (error) throw error;
  return data;
}

export function usePantry() {
  return useQuery({ queryKey: ["pantry"], queryFn: fetchPantry });
}

/**
 * Build the name columns for text typed in `lang`. English stays canonical (it's
 * what pantry↔ingredient matching uses), so a non-English entry is translated
 * back into English.
 */
export async function buildNameColumns(
  text: string,
  lang: Lang,
): Promise<{ name_en: string; name_it?: string; name_zh?: string }> {
  const value = text.trim();
  if (lang === "en") return { name_en: value };
  const english = await translateText(value, "en", lang);
  return lang === "it"
    ? { name_en: english, name_it: value }
    : { name_en: english, name_zh: value };
}

export function usePantryMutations() {
  const qc = useQueryClient();
  // Pantry changes affect what the shopping list excludes → regenerate.
  const after = async () => {
    await regenerateShoppingList();
    await qc.invalidateQueries({ queryKey: ["pantry"] });
    await qc.invalidateQueries({ queryKey: ["shopping"] });
  };

  const add = useMutation({
    mutationFn: async (args: {
      name: string;
      category_id: string | null;
      lang: Lang;
    }) => {
      if (!args.name.trim()) throw new Error("empty");
      const names = await buildNameColumns(args.name, args.lang);
      // A shelf-scoped add already knows its category; anything else gets one
      // guessed from the name rather than being dumped in Unfiled.
      const categories = args.category_id ? [] : await fetchCategories();
      const row: TablesInsert<"pantry_items"> = {
        ...names,
        category_id: resolveCategoryId(
          args.category_id,
          names.name_en,
          categories,
        ),
      };
      const { data, error } = await db
        .from("pantry_items")
        .insert(row)
        .select("id")
        .maybeSingle();
      // Ignore unique-violation (already in pantry).
      if (error && error.code !== "23505") throw error;
      return data?.id ?? null;
    },
    onSuccess: after,
  });

  /** Renaming edits only the current language's column. */
  const rename = useMutation({
    mutationFn: async (args: { id: string; name: string; lang: Lang }) => {
      const value = args.name.trim();
      if (!value) throw new Error("empty");
      const patch =
        args.lang === "en"
          ? { name_en: value }
          : args.lang === "it"
            ? { name_it: value }
            : { name_zh: value };
      const { error } = await db
        .from("pantry_items")
        .update(patch)
        .eq("id", args.id);
      if (error && error.code !== "23505") throw error;
    },
    onSuccess: after,
  });

  const setCategory = useMutation({
    mutationFn: async (args: { id: string; category_id: string | null }) => {
      const { error } = await db
        .from("pantry_items")
        .update({ category_id: args.category_id })
        .eq("id", args.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["pantry"] }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await db.from("pantry_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: after,
  });

  /** Remove several at once — used by the cooked-meal pantry cleanup. */
  const removeMany = useMutation({
    mutationFn: async (ids: string[]) => {
      if (!ids.length) return;
      const { error } = await db
        .from("pantry_items")
        .delete()
        .in("id", ids);
      if (error) throw error;
    },
    onSuccess: after,
  });

  /** Put deleted rows back exactly as they were (undo). */
  const restore = useMutation({
    mutationFn: async (rows: PantryItem[]) => {
      if (!rows.length) return;
      const { error } = await db.from("pantry_items").upsert(rows);
      if (error) throw error;
    },
    onSuccess: after,
  });

  return { add, rename, setCategory, remove, removeMany, restore };
}
