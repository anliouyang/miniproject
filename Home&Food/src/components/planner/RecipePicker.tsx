import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/recipes/FilterBar";
import { RecipeGrid } from "@/components/recipes/RecipeGrid";
import { useRecipes } from "@/hooks/useRecipes";
import { useTags } from "@/hooks/useTags";
import { filterRecipes, tagCategoryIndex } from "@/lib/recipe-filter";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialSelected: string[];
  max: number;
  onConfirm: (recipeIds: string[]) => void;
};

/** Multi-select recipe picker for a Cook-Home slot (order preserved). */
export function RecipePicker({
  open,
  onOpenChange,
  initialSelected,
  max,
  onConfirm,
}: Props) {
  const { t } = useTranslation();
  const { data: recipes = [] } = useRecipes();
  const {
    data: tags = [],
    isLoading: tagsLoading,
    isError: tagsError,
  } = useTags();
  const [tagFilter, setTagFilter] = useState<Set<string>>(new Set());
  const [chosen, setChosen] = useState<string[]>(initialSelected);

  const filtered = useMemo(
    () => filterRecipes(recipes, tagFilter, tagCategoryIndex(tags)),
    [recipes, tagFilter, tags],
  );
  const chosenSet = useMemo(() => new Set(chosen), [chosen]);

  const toggleTag = (id: string) =>
    setTagFilter((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleRecipe = (id: string) =>
    setChosen((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= max) return prev; // enforce the cap
      return [...prev, id];
    });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>
            {t("planner.chooseRecipes")}{" "}
            <span className="text-base font-normal text-muted-foreground">
              ({chosen.length}/{max})
            </span>
          </DialogTitle>
        </DialogHeader>

        {chosen.length >= max && (
          <p className="rounded-[0.75rem] bg-secondary/15 px-3 py-2 text-sm text-secondary-foreground">
            {t("planner.maxRecipes", { max })}
          </p>
        )}

        {tagsError && (
          <p role="status" className="text-sm text-destructive">
            {t("recipes.tagsError")}
          </p>
        )}

        {!tagsError && !tagsLoading && (
          <FilterBar
            tags={tags}
            selected={tagFilter}
            onToggle={toggleTag}
            onClear={() => setTagFilter(new Set())}
          />
        )}

        {filtered.length === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            {t("recipes.empty")}
          </p>
        ) : (
          <div className="mt-2">
            <RecipeGrid
              recipes={filtered}
              selectedIds={chosenSet}
              actionLabel={t("planner.addToPlan")}
              onSelect={toggleRecipe}
            />
          </div>
        )}

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {t("form.cancel")}
          </Button>
          <Button
            onClick={() => {
              onConfirm(chosen);
              onOpenChange(false);
            }}
          >
            {t("planner.done")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
