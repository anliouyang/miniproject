import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RestaurantCard } from "@/components/restaurants/RestaurantCard";
import {
  useRestaurants,
  useRestaurantMutations,
  restaurantAverage,
  type Restaurant,
} from "@/hooks/useRestaurants";

type Sort = "recent" | "name" | "rating" | "visits";
const SORTS: Sort[] = ["recent", "name", "rating", "visits"];

function latestVisitDate(r: Restaurant): string {
  // visits are pre-sorted newest-first in the hook
  return r.visits[0]?.visit_date ?? "";
}

function sortRestaurants(list: Restaurant[], sort: Sort): Restaurant[] {
  const copy = [...list];
  switch (sort) {
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "rating":
      return copy.sort(
        (a, b) => (restaurantAverage(b) ?? -1) - (restaurantAverage(a) ?? -1),
      );
    case "visits":
      return copy.sort((a, b) => b.visits.length - a.visits.length);
    case "recent":
    default:
      return copy.sort((a, b) =>
        latestVisitDate(b).localeCompare(latestVisitDate(a)),
      );
  }
}

export function RestaurantsPage() {
  const { t } = useTranslation();
  const { data: restaurants, isLoading } = useRestaurants();
  const { addRestaurant } = useRestaurantMutations();
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("recent");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await addRestaurant.mutateAsync(name);
    setName("");
  };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = (restaurants ?? []).filter((r) =>
      r.name.toLowerCase().includes(q),
    );
    return sortRestaurants(filtered, sort);
  }, [restaurants, query, sort]);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
          {t("restaurants.subtitle")}
        </p>
        <h1 className="font-headline text-5xl font-medium text-primary sm:text-6xl">
          {t("restaurants.title")}
        </h1>
      </header>

      <form onSubmit={submit} className="flex gap-2">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("restaurants.namePlaceholder")}
        />
        <Button
          type="submit"
          disabled={!name.trim() || addRestaurant.isPending}
          className="gap-1.5"
        >
          <Plus className="h-4 w-4" />
          {t("restaurants.add")}
        </Button>
      </form>

      {/* Sort + search (PRD "Should have") */}
      {restaurants && restaurants.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-48">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("restaurants.searchPlaceholder")}
              className="h-11 pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {t("restaurants.sortLabel")}
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-11 rounded-[0.75rem] border border-white/60 bg-white/50 px-3 text-sm backdrop-blur-md outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {t(`restaurants.sort_${s}`)}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {isLoading ? (
        <p className="text-muted-foreground">…</p>
      ) : shown.length > 0 ? (
        <div className="space-y-6">
          {shown.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-muted-foreground">
          {restaurants && restaurants.length > 0
            ? t("restaurants.noMatch")
            : t("restaurants.empty")}
        </p>
      )}
    </div>
  );
}
