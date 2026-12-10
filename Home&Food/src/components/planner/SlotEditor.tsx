import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  UtensilsCrossed,
  ShoppingBag,
  CookingPot,
  Plus,
  Minus,
  X,
  GripVertical,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RecipePicker } from "@/components/planner/RecipePicker";
import { RecipeTitle } from "@/components/recipes/RecipeTitle";
import { useRecipes } from "@/hooks/useRecipes";
import { useNav } from "@/lib/nav";
import {
  usePlannerMutations,
  MAX_SLOT_RECIPES,
  type MealType,
  type PlanSlot,
  type SlotRecipe,
} from "@/hooks/usePlanner";

const MAX_SERVINGS = 20;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  date: string;
  mealType: MealType;
  mealLabel: string;
  slot: PlanSlot | null;
};

export function SlotEditor({
  open,
  onOpenChange,
  date,
  mealType,
  mealLabel,
  slot,
}: Props) {
  const { t } = useTranslation();
  const { data: recipes = [] } = useRecipes();
  const { saveSlot, clearSlot } = usePlannerMutations();
  const { openRecipe } = useNav();

  const [eatOut, setEatOut] = useState(slot?.eat_out ?? false);
  const [takeaway, setTakeaway] = useState(slot?.takeaway ?? false);
  const [cookHome, setCookHome] = useState(slot?.cook_home ?? false);
  const [slotRecipes, setSlotRecipes] = useState<SlotRecipe[]>(
    slot?.recipes ?? [],
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const recipeById = useMemo(
    () => new Map(recipes.map((r) => [r.id, r])),
    [recipes],
  );

  const modes = [
    { key: "eatOut", on: eatOut, toggle: () => setEatOut((v) => !v), Icon: UtensilsCrossed, label: t("planner.eatOut") },
    { key: "takeaway", on: takeaway, toggle: () => setTakeaway((v) => !v), Icon: ShoppingBag, label: t("planner.takeaway") },
    { key: "cookHome", on: cookHome, toggle: () => setCookHome((v) => !v), Icon: CookingPot, label: t("planner.cookHome") },
  ];

  const setServings = (recipeId: string, delta: number) =>
    setSlotRecipes((prev) =>
      prev.map((r) =>
        r.recipeId === recipeId
          ? { ...r, servings: Math.min(MAX_SERVINGS, Math.max(1, r.servings + delta)) }
          : r,
      ),
    );

  const removeRecipe = (recipeId: string) =>
    setSlotRecipes((prev) => prev.filter((r) => r.recipeId !== recipeId));

  const moveRecipe = (from: number, to: number) =>
    setSlotRecipes((prev) => {
      if (to < 0 || to >= prev.length || from === to) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });

  // Merge picker result (ordered ids), keeping existing servings for kept recipes.
  const applyPicked = (ids: string[]) =>
    setSlotRecipes((prev) => {
      const byId = new Map(prev.map((r) => [r.recipeId, r]));
      return ids.map((id) => byId.get(id) ?? { recipeId: id, servings: 1 });
    });

  const save = () => {
    saveSlot.mutate({
      date,
      meal_type: mealType,
      eat_out: eatOut,
      takeaway,
      cook_home: cookHome,
      recipes: slotRecipes,
    });
    onOpenChange(false);
  };

  const clear = () => {
    clearSlot.mutate({ date, meal_type: mealType });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("planner.planFor", { slot: mealLabel })}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-2">
          {modes.map(({ key, on, toggle, Icon, label }) => (
            <button
              key={key}
              onClick={toggle}
              aria-pressed={on}
              className={cn(
                "flex flex-col items-center gap-2 rounded-[1rem] border px-2 py-4 text-sm font-medium transition-all",
                on
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-black/10 text-muted-foreground hover:bg-white/40",
              )}
            >
              <Icon className="h-6 w-6" />
              {label}
            </button>
          ))}
        </div>

        {cookHome && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t("planner.chooseRecipes")} ({slotRecipes.length}/
                {MAX_SLOT_RECIPES})
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPickerOpen(true)}
                className="gap-1"
              >
                <Plus className="h-4 w-4" />
                {t("planner.addRecipes")}
              </Button>
            </div>

            {slotRecipes.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {t("planner.noRecipesYet")}
              </p>
            ) : (
              <ul className="space-y-2">
                {slotRecipes.map((sr, i) => {
                  const r = recipeById.get(sr.recipeId);
                  if (!r) return null;
                  return (
                    <li
                      key={sr.recipeId}
                      draggable
                      onDragStart={() => setDragIndex(i)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragIndex !== null) moveRecipe(dragIndex, i);
                        setDragIndex(null);
                      }}
                      className="glass flex items-center gap-2 rounded-[0.9rem] p-2"
                    >
                      <span
                        className="cursor-grab text-muted-foreground/60 active:cursor-grabbing"
                        aria-label={t("cupboard.reorder")}
                      >
                        <GripVertical className="h-4 w-4" />
                      </span>
                      {/* Tap the recipe to open its full detail (ingredients + steps) */}
                      <button
                        onClick={() => {
                          openRecipe(sr.recipeId);
                          onOpenChange(false);
                        }}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left transition-opacity hover:opacity-70"
                        title={t("recipes.viewRecipe")}
                      >
                        {r.photos[0] && (
                          <img
                            src={r.photos[0].url}
                            alt=""
                            className="h-9 w-9 shrink-0 rounded-full object-cover"
                          />
                        )}
                        <span className="min-w-0 flex-1 truncate text-sm">
                          <RecipeTitle recipe={r} />
                        </span>
                      </button>

                      {/* Servings / batch stepper */}
                      <div
                        className="flex items-center gap-1"
                        aria-label={t("planner.servings")}
                      >
                        <button
                          onClick={() => setServings(sr.recipeId, -1)}
                          disabled={sr.servings <= 1}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-black/10 text-muted-foreground hover:bg-white/50 disabled:opacity-30"
                          aria-label={t("planner.decrease")}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums">
                          ×{sr.servings}
                        </span>
                        <button
                          onClick={() => setServings(sr.recipeId, 1)}
                          disabled={sr.servings >= MAX_SERVINGS}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-black/10 text-muted-foreground hover:bg-white/50 disabled:opacity-30"
                          aria-label={t("planner.increase")}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeRecipe(sr.recipeId)}
                        className="rounded-full p-1 text-muted-foreground hover:text-destructive"
                        aria-label={t("form.remove")}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        <DialogFooter className="sm:justify-between">
          {slot ? (
            <Button
              variant="ghost"
              onClick={clear}
              className="text-destructive hover:bg-destructive/10"
            >
              {t("planner.clear")}
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              {t("form.cancel")}
            </Button>
            <Button onClick={save} disabled={saveSlot.isPending}>
              {t("form.save")}
            </Button>
          </div>
        </DialogFooter>

        {pickerOpen && (
          <RecipePicker
            open={pickerOpen}
            onOpenChange={setPickerOpen}
            initialSelected={slotRecipes.map((r) => r.recipeId)}
            max={MAX_SLOT_RECIPES}
            onConfirm={applyPicked}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
