import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Search } from "lucide-react";
import { FilterBar } from "@/components/recipes/FilterBar";
import { RecipeGrid } from "@/components/recipes/RecipeGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RecipeDetail } from "@/components/recipes/RecipeDetail";
import { RecipeForm } from "@/components/recipes/RecipeForm";
import { DeleteRecipeDialog } from "@/components/recipes/DeleteRecipeDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useRecipes } from "@/hooks/useRecipes";
import { useTags } from "@/hooks/useTags";
import { useCurrentLang } from "@/hooks/useAutoTranslate";
import { useNav } from "@/lib/nav";
import { recipeMatchesSearch } from "@/lib/recipe-search";
import { filterRecipes, tagCategoryIndex } from "@/lib/recipe-filter";
import { pickField, type Lang } from "@/lib/pick-lang";
import type { Recipe } from "@/types/recipe";

/** `oldest` is the order the library has always used, so it stays the default. */
type Sort = "oldest" | "newest" | "name";
const SORTS: Sort[] = ["oldest", "newest", "name"];

function sortRecipes(recipes: Recipe[], sort: Sort, lang: Lang): Recipe[] {
  const copy = [...recipes];
  switch (sort) {
    case "newest":
      return copy.reverse(); // the hook already returns them oldest-first
    case "name":
      return copy.sort((a, b) =>
        pickField(a, "title", lang).localeCompare(
          pickField(b, "title", lang),
          lang,
        ),
      );
    case "oldest":
    default:
      return copy;
  }
}

type View =
  | { kind: "library" }
  | { kind: "detail"; id: string }
  | { kind: "create" }
  | { kind: "edit"; id: string; lang?: Lang };

export function RecipesPage() {
  const { t } = useTranslation();
  const { data: recipes, isLoading, isError } = useRecipes();
  const {
    data: tags = [],
    isLoading: tagsLoading,
    isError: tagsError,
  } = useTags();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("oldest");
  const [view, setView] = useState<View>({ kind: "library" });
  const [deleteTarget, setDeleteTarget] = useState<Recipe | null>(null);
  const { pendingRecipeId, clearPendingRecipe } = useNav();
  const lang = useCurrentLang();

  // Another page (e.g. the planner) asked to open a recipe's detail.
  useEffect(() => {
    if (pendingRecipeId) {
      setView({ kind: "detail", id: pendingRecipeId });
      clearPendingRecipe();
    }
  }, [pendingRecipeId, clearPendingRecipe]);

  const tagIndex = useMemo(() => tagCategoryIndex(tags), [tags]);

  const filtered = useMemo(
    () =>
      sortRecipes(
        filterRecipes(recipes ?? [], selected, tagIndex).filter((r) =>
          recipeMatchesSearch(r, query),
        ),
        sort,
        lang,
      ),
    [recipes, selected, tagIndex, query, sort, lang],
  );

  const toggle = (tagId: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(tagId)) next.delete(tagId);
      else next.add(tagId);
      return next;
    });

  const byId = (id: string) => (recipes ?? []).find((r) => r.id === id) ?? null;
  const activeRecipe =
    view.kind === "detail" || view.kind === "edit" ? byId(view.id) : null;

  if (view.kind === "create" || view.kind === "edit") {
    return (
      <RecipeForm
        recipe={view.kind === "edit" ? activeRecipe : null}
        initialLang={view.kind === "edit" ? view.lang : undefined}
        onDone={() =>
          setView(
            view.kind === "edit"
              ? { kind: "detail", id: view.id }
              : { kind: "library" },
          )
        }
      />
    );
  }

  if (view.kind === "detail" && activeRecipe) {
    return (
      <RecipeDetail
        recipe={activeRecipe}
        onBack={() => setView({ kind: "library" })}
        onEdit={() => setView({ kind: "edit", id: activeRecipe.id })}
        onDelete={() => setDeleteTarget(activeRecipe)}
        onAddTranslation={(lang) =>
          setView({ kind: "edit", id: activeRecipe.id, lang })
        }
      />
    );
  }

  return (
    <div className="space-y-10">
      <header className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
            {t("recipes.subtitle")}
          </p>
          <h1 className="font-headline text-5xl font-medium leading-tight text-primary sm:text-6xl">
            {t("recipes.title")}
          </h1>
        </div>
        <Button
          onClick={() => setView({ kind: "create" })}
          className="hidden gap-1.5 sm:inline-flex"
        >
          <Plus className="h-4 w-4" />
          {t("recipes.add")}
        </Button>
      </header>

      {!isLoading && !isError && recipes && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-56 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-outline" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("recipes.searchPlaceholder")}
                className="h-14 pl-12"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t("recipes.sortLabel")}
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                aria-label={t("recipes.sortLabel")}
                className="h-14 rounded-[0.75rem] border border-white/60 bg-white/50 px-3 text-sm backdrop-blur-md outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                {SORTS.map((s) => (
                  <option key={s} value={s}>
                    {t(`recipes.sort_${s}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {tagsError && (
            <p role="status" className="text-sm text-destructive">
              {t("recipes.tagsError")}
            </p>
          )}
          {/*
            The filter is not rendered until its options exist: with no
            catalogue there are no chips, and a selection that cannot be
            evaluated must not look like one that matches everything (RVW-211).
          */}
          {!tagsError && !tagsLoading && (
            <FilterBar
              tags={tags}
              selected={selected}
              onToggle={toggle}
              onClear={() => setSelected(new Set())}
            />
          )}
        </div>
      )}

      {isLoading && (
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="h-56 w-full rounded-[1.25rem]" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <p className="rounded-[1rem] bg-destructive/10 px-6 py-4 text-destructive">
          {t("recipes.loadError")}
        </p>
      )}

      {!isLoading && !isError && filtered.length === 0 && (
        <p
          role="status"
          className="py-16 text-center text-lg text-muted-foreground"
        >
          {t("recipes.empty")}
        </p>
      )}

      {!isLoading && !isError && filtered.length > 0 && (
        <RecipeGrid
          recipes={filtered}
          onSelect={(id) => setView({ kind: "detail", id })}
        />
      )}

      {/* Mobile add FAB (sits above the bottom nav) */}
      <button
        onClick={() => setView({ kind: "create" })}
        className="fixed bottom-24 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl active:scale-90 sm:hidden"
        aria-label={t("recipes.add")}
      >
        <Plus className="h-6 w-6" />
      </button>

      {deleteTarget && (
        <DeleteRecipeDialog
          recipe={deleteTarget}
          open={!!deleteTarget}
          onOpenChange={(o) => !o && setDeleteTarget(null)}
          onDeleted={() => {
            setDeleteTarget(null);
            setView({ kind: "library" });
          }}
        />
      )}
    </div>
  );
}
