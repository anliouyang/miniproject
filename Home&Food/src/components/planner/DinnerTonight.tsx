import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, CookingPot, ShoppingCart } from "lucide-react";
import { FilterBar } from "@/components/recipes/FilterBar";
import { RecipeTitle } from "@/components/recipes/RecipeTitle";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRecipes } from "@/hooks/useRecipes";
import { useTags } from "@/hooks/useTags";
import { usePantry } from "@/hooks/usePantry";
import { useCurrentLang } from "@/hooks/useAutoTranslate";
import { pantryKey } from "@/lib/ingredients";
import { recommendDinner } from "@/lib/recommendation";
import { addMissingToShoppingList } from "@/lib/shopping-list-action";
import { reportStorageError } from "@/lib/local-db/storage-error";
import { useNav } from "@/lib/nav";
import type { Recipe } from "@/types/recipe";

/** The card's cap: at most ten suggestions, only when more than ten match. */
const LIMIT = 10;

/**
 * « Dinner tonight » — the recommendation at the top of the Planner (REQ-002,
 * DES-004).
 *
 * The section only renders: the ranking is the sprint-1 pure `recommendDinner`,
 * reused unchanged, and its tag filter is the shared `FilterBar` with the
 * section's **own** selection — deliberately not the library's, so filtering
 * the library never hides a dinner suggestion (design § Shared State).
 *
 * The pantry keys are derived on every render from the shared store, and the
 * shopping list is never an input at all (REQ-002 criteria 7 and 8).
 */
export function DinnerTonight() {
  const { t } = useTranslation();
  const lang = useCurrentLang();
  const {
    data: recipes = [],
    isLoading: recipesLoading,
    isError: recipesError,
  } = useRecipes();
  const {
    data: tags = [],
    isLoading: tagsLoading,
    isError: tagsError,
  } = useTags();
  const {
    data: pantry = [],
    isLoading: pantryLoading,
    isError: pantryError,
  } = usePantry();
  // The ranking needs all three inputs: while any is still loading — or has
  // failed — the section must not claim "no recipe matches" (RVW-099). The tag
  // catalogue joined them in sprint 3 (RVW-155/221).
  const isLoading = recipesLoading || pantryLoading || tagsLoading;
  const isError = recipesError || pantryError || tagsError;
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const qc = useQueryClient();
  const { setPage } = useNav();
  // Rows whose « add missing » press has landed, so the press is visibly
  // acknowledged and a second press reads as a no-op (RVW-098).
  const [added, setAdded] = useState<Set<string>>(new Set());

  const pantryKeys = useMemo(
    () => new Set(pantry.map((item) => pantryKey(item.name_en))),
    [pantry],
  );

  const dinner = useMemo(
    () => recommendDinner({ recipes, tags, selected, pantryKeys, lang, limit: LIMIT }),
    [recipes, tags, selected, pantryKeys, lang],
  );

  // The action writes the shopping list only. Its cache is the sole thing
  // invalidated — the pantry and the ranking are never inputs, so adding a
  // recipe's missing items leaves the recommendation exactly as it was
  // (REQ-002 criterion 9).
  const addMissing = useMutation({
    mutationFn: (recipe: Recipe) =>
      addMissingToShoppingList({ recipe, pantryKeys, lang }),
    onSuccess: (_data, recipe) => {
      setAdded((prev) => {
        const next = new Set(prev);
        next.add(recipe.id);
        return next;
      });
      qc.invalidateQueries({ queryKey: ["shopping"] });
    },
    // A failed write must never be silent (REQ-104): route it to the app-shell
    // error surface instead of letting React Query swallow it (RVW-092).
    onError: (error) => reportStorageError("write-failed", error),
  });

  const toggle = (tagId: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(tagId)) next.delete(tagId);
      else next.add(tagId);
      return next;
    });

  return (
    <section
      aria-labelledby="dinner-tonight-title"
      className="glass space-y-6 rounded-[1.25rem] p-6"
    >
      <header className="space-y-1">
        <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
          {t("dinner.subtitle")}
        </p>
        <h2
          id="dinner-tonight-title"
          className="font-headline text-3xl font-medium text-primary"
        >
          {t("dinner.title")}
        </h2>
      </header>

      <FilterBar
        tags={tags}
        selected={selected}
        onToggle={toggle}
        onClear={() => setSelected(new Set())}
      />

      {isLoading ? (
        <div
          className="space-y-3"
          aria-busy="true"
          data-testid="dinner-loading"
        >
          <Skeleton className="h-20 w-full rounded-[0.75rem]" />
          <Skeleton className="h-20 w-full rounded-[0.75rem]" />
        </div>
      ) : isError ? (
        <p
          role="alert"
          className="rounded-[1rem] bg-destructive/10 px-6 py-4 text-destructive"
        >
          {t("recipes.loadError")}
        </p>
      ) : dinner.length === 0 ? (
        <p
          role="status"
          className="rounded-[1rem] bg-white/40 px-6 py-8 text-center text-muted-foreground"
        >
          {t("dinner.empty")}
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {dinner.map((entry) => (
            <li
              key={entry.recipe.id}
              className="flex flex-col gap-1 rounded-[0.75rem] border border-white/60 bg-white/40 p-4"
            >
              <span className="font-medium text-foreground" data-recipe-name>
                <RecipeTitle recipe={entry.recipe} />
              </span>
              {entry.missingCount === 0 ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                  <CookingPot className="h-4 w-4" />
                  {t("dinner.canCookNow")}
                </span>
              ) : (
                <span className="text-sm text-muted-foreground">
                  {t("dinner.missing", {
                    n: entry.missingCount,
                    items: entry.missing.join(", "),
                  })}
                </span>
              )}
              {entry.missingCount > 0 &&
                (added.has(entry.recipe.id) ? (
                  <div className="mt-1 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                      <Check className="h-4 w-4" />
                      {t("dinner.added")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPage("shopping")}
                      className="text-sm font-medium text-terracotta hover:underline"
                    >
                      {t("dinner.viewList")}
                    </button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-1 self-start gap-1.5"
                    disabled={addMissing.isPending}
                    onClick={() => addMissing.mutate(entry.recipe)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {t("dinner.addMissing")}
                  </Button>
                ))}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
