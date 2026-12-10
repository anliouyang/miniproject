import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { db } from "@/lib/db";
import type { Lang } from "@/lib/pick-lang";
import type { Tables, TablesUpdate } from "@/types/database";

export type Category = Tables<"categories">;

/**
 * Also called straight from mutations that need to pick a category for a new
 * item without a React render in between (see `lib/ingredients`).
 */
export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await db
    .from("categories")
    .select("*")
    .order("sort_order")
    .order("created_at");
  if (error) throw error;
  return data;
}

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: fetchCategories });
}

export type CategoryInput = { name: string; color: string; icon: string };

export function useCategoryMutations() {
  const qc = useQueryClient();
  // Deleting a category nulls items' category_id (FK), so refresh items too.
  const invalidate = async () => {
    await Promise.all([
      qc.invalidateQueries({ queryKey: ["categories"] }),
      qc.invalidateQueries({ queryKey: ["pantry"] }),
      qc.invalidateQueries({ queryKey: ["shopping"] }),
    ]);
  };

  const add = useMutation({
    mutationFn: async (input: CategoryInput) => {
      const name = input.name.trim();
      if (!name) throw new Error("empty");
      const { data: existing } = await db
        .from("categories")
        .select("sort_order");
      const nextOrder =
        (existing ?? []).reduce((m, c) => Math.max(m, c.sort_order), -1) + 1;
      const { error } = await db.from("categories").insert({
        name,
        color: input.color,
        icon: input.icon,
        sort_order: nextOrder,
      });
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const update = useMutation({
    mutationFn: async (args: { id: string } & Partial<CategoryInput>) => {
      const { id, ...rest } = args;
      const patch: TablesUpdate<"categories"> = {};
      if (rest.name !== undefined) patch.name = rest.name.trim();
      if (rest.color !== undefined) patch.color = rest.color;
      if (rest.icon !== undefined) patch.icon = rest.icon;
      const { error } = await db
        .from("categories")
        .update(patch)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  // Quick inline rename (double-click header) — edits the current language only.
  const rename = useMutation({
    mutationFn: async (args: { id: string; name: string; lang: Lang }) => {
      const value = args.name.trim();
      if (!value) throw new Error("empty");
      const patch: TablesUpdate<"categories"> =
        args.lang === "en"
          ? { name: value }
          : args.lang === "it"
            ? { name_it: value }
            : { name_zh: value };
      const { error } = await db
        .from("categories")
        .update(patch)
        .eq("id", args.id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await db.from("categories").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  // Persist a new order (sort_order = index) after a shelf drag-reorder.
  const reorder = useMutation({
    mutationFn: async (orderedIds: string[]) => {
      await Promise.all(
        orderedIds.map((id, i) =>
          db.from("categories").update({ sort_order: i }).eq("id", id),
        ),
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });

  return { add, update, rename, remove, reorder };
}
