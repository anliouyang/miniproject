import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TranslatedName } from "@/components/cupboard/TranslatedName";
import { RecipeTitle } from "@/components/recipes/RecipeTitle";
import { useRecipes } from "@/hooks/useRecipes";
import { usePantry, type PantryItem } from "@/hooks/usePantry";
import { usePlannerMutations, type PlanSlot } from "@/hooks/usePlanner";
import { pantryKey } from "@/lib/ingredients";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slot: PlanSlot;
  mealLabel: string;
};

/**
 * "I cooked this" — the moment the pantry gets out of date.
 *
 * Rather than guessing what was used up (quantities aren't tracked, and half a
 * bag of flour is still a bag of flour), this lists the pantry items this
 * meal's recipes call for and asks which ones are now finished. Nothing is
 * ticked to begin with: an accidental confirm should cost nothing.
 */
export function CookedDialog({ open, onOpenChange, slot, mealLabel }: Props) {
  const { t } = useTranslation();
  const { data: recipes = [] } = useRecipes();
  const { data: pantryItems = [] } = usePantry();
  const { setCooked } = usePlannerMutations();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const plannedRecipes = useMemo(
    () =>
      slot.recipes
        .map((r) => recipes.find((x) => x.id === r.recipeId))
        .filter((r): r is (typeof recipes)[number] => r != null),
    [slot.recipes, recipes],
  );

  /**
   * Pantry rows this meal actually used, matched on the canonical ingredient
   * name so "Sliced pork belly" in the pantry is found by a recipe's
   * "Pork belly".
   */
  const used = useMemo(() => {
    const wanted = new Set(
      plannedRecipes.flatMap((r) =>
        r.ingredient_lines.map((l) => pantryKey(l.name_en)),
      ),
    );
    return pantryItems.filter((p) => wanted.has(pantryKey(p.name_en)));
  }, [plannedRecipes, pantryItems]);

  const toggleOne = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const allSelected = used.length > 0 && selected.size === used.length;
  const toggleAll = () =>
    setSelected(allSelected ? new Set() : new Set(used.map((p) => p.id)));

  const confirm = () => {
    setCooked.mutate({
      slotId: slot.id,
      cooked: true,
      usedUpPantryIds: [...selected],
    });
    onOpenChange(false);
  };

  const row = (item: PantryItem) => {
    const on = selected.has(item.id);
    return (
      <li key={item.id}>
        <button
          onClick={() => toggleOne(item.id)}
          aria-pressed={on}
          className={cn(
            "glass flex w-full items-center gap-2 rounded-[0.9rem] px-3 py-2 text-left text-sm transition-colors",
            on && "ring-2 ring-secondary/50",
          )}
        >
          <span
            className={cn(
              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
              on
                ? "border-secondary bg-secondary text-secondary-foreground"
                : "border-black/20",
            )}
          >
            {on && <Check className="h-3.5 w-3.5" />}
          </span>
          <span className={cn("flex-1", on && "font-medium")}>
            <TranslatedName
              en={item.name_en}
              it={item.name_it}
              zh={item.name_zh}
            />
          </span>
        </button>
      </li>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("planner.cookedTitle", { slot: mealLabel })}</DialogTitle>
        </DialogHeader>

        {plannedRecipes.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {plannedRecipes.map((r, i) => (
              <span key={r.id}>
                {i > 0 && ", "}
                <RecipeTitle recipe={r} />
              </span>
            ))}
          </p>
        )}

        {used.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("planner.cookedNothingInPantry")}
          </p>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t("planner.cookedHint")}
              </span>
              <Button variant="ghost" size="sm" onClick={toggleAll}>
                {allSelected ? t("planner.selectNone") : t("planner.selectAll")}
              </Button>
            </div>
            <ul className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {used.map(row)}
            </ul>
          </div>
        )}

        <DialogFooter className="sm:justify-between">
          <span className="self-center text-xs text-muted-foreground">
            {selected.size > 0
              ? t("planner.cookedSelected", { count: selected.size })
              : t("planner.cookedKeepAll")}
          </span>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              {t("form.cancel")}
            </Button>
            <Button onClick={confirm} disabled={setCooked.isPending}>
              {t("planner.cookedConfirm")}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
