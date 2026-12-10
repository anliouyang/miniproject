import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { db } from "@/lib/db";
import type { Tables } from "@/types/database";

export type Visit = Tables<"restaurant_visits">;
export type Restaurant = Tables<"restaurants"> & { visits: Visit[] };

export const SCORE_FIELDS = [
  "score_location",
  "score_environment",
  "score_service",
  "score_pricing",
  "score_taste",
] as const;

export type ScoreField = (typeof SCORE_FIELDS)[number];

/** Overall = average of the five 1–5 scores (SPEC assumption, not stored). */
export function visitOverall(v: Visit): number {
  const sum = SCORE_FIELDS.reduce((acc, f) => acc + (v[f] as number), 0);
  return sum / SCORE_FIELDS.length;
}

export function restaurantAverage(r: Restaurant): number | null {
  if (r.visits.length === 0) return null;
  const sum = r.visits.reduce((acc, v) => acc + visitOverall(v), 0);
  return sum / r.visits.length;
}

async function fetchRestaurants(): Promise<Restaurant[]> {
  const { data, error } = await db
    .from("restaurants")
    .select("*, restaurant_visits(*)")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data as (Tables<"restaurants"> & { restaurant_visits: Visit[] })[]).map(
    (r) => ({
      ...r,
      visits: [...r.restaurant_visits].sort((a, b) =>
        b.visit_date.localeCompare(a.visit_date),
      ),
    }),
  );
}

export function useRestaurants() {
  return useQuery({ queryKey: ["restaurants"], queryFn: fetchRestaurants });
}

export type VisitInput = {
  visit_date: string;
  score_location: number;
  score_environment: number;
  score_service: number;
  score_pricing: number;
  score_taste: number;
  comments: string | null;
};

export function useRestaurantMutations() {
  const qc = useQueryClient();
  const invalidate = () => qc.invalidateQueries({ queryKey: ["restaurants"] });

  const addRestaurant = useMutation({
    mutationFn: async (name: string) => {
      const trimmed = name.trim();
      if (!trimmed) throw new Error("empty");
      const { data, error } = await db
        .from("restaurants")
        .insert({ name: trimmed })
        .select("id")
        .single();
      if (error) throw error;
      return data.id as string;
    },
    onSuccess: invalidate,
  });

  const deleteRestaurant = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await db.from("restaurants").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const addVisit = useMutation({
    mutationFn: async (args: { restaurant_id: string } & VisitInput) => {
      const { error } = await db.from("restaurant_visits").insert(args);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const updateVisit = useMutation({
    mutationFn: async (args: { id: string } & VisitInput) => {
      const { id, ...rest } = args;
      const { error } = await db
        .from("restaurant_visits")
        .update(rest)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const deleteVisit = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await db
        .from("restaurant_visits")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  return {
    addRestaurant,
    deleteRestaurant,
    addVisit,
    updateVisit,
    deleteVisit,
  };
}
