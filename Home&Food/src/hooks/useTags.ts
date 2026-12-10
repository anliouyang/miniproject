import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { db } from "@/lib/db";
import type { Tag, TagCategory } from "@/types/recipe";

async function fetchTags(): Promise<Tag[]> {
  const { data, error } = await db.from("tags").select("*");
  if (error) throw error;
  return data;
}

export function useTags() {
  return useQuery({ queryKey: ["tags"], queryFn: fetchTags });
}

export type NewTag = {
  category: TagCategory;
  label_en: string;
  label_it: string;
  label_zh: string;
};

export function useCreateTag() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (tag: NewTag): Promise<Tag> => {
      // SPEC: a custom tag requires EN + IT + ZH labels — enforce before insert.
      if (!tag.label_en.trim() || !tag.label_it.trim() || !tag.label_zh.trim()) {
        throw new Error("All three language labels are required.");
      }
      const { data, error } = await db
        .from("tags")
        .insert(tag)
        .select("*")
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tags"] }),
  });
}
