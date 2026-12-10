import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plus,
  X,
  Trash2,
  UtensilsCrossed,
  ShoppingBag,
  CookingPot,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { cn } from "@/lib/utils";
import { SlotEditor } from "@/components/planner/SlotEditor";
import { CookedDialog } from "@/components/planner/CookedDialog";
import { DinnerTonight } from "@/components/planner/DinnerTonight";
import {
  usePlanner,
  usePlannerMutations,
  countPlanSlots,
  type MealType,
  type PlanSlot,
} from "@/hooks/usePlanner";
import { useRecipes } from "@/hooks/useRecipes";
import { startOfWeek, addDays, formatISO } from "@/lib/date";
import { RecipeTitle } from "@/components/recipes/RecipeTitle";
import type { Recipe } from "@/types/recipe";

const MEALS: MealType[] = ["breakfast", "lunch", "dinner"];
const MEAL_KEY: Record<MealType, string> = {
  breakfast: "planner.breakfast",
  lunch: "planner.lunch",
  dinner: "planner.dinner",
};

export function PlannerPage() {
  const { t, i18n } = useTranslation();
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const { data: slots } = usePlanner(weekStart);
  const { data: recipes = [] } = useRecipes();
  const { clearSlot, setCooked, clearAll } = usePlannerMutations();
  // Confirming a wipe means saying how much it takes, so the count is read
  // when the dialog opens rather than guessed from the week on screen.
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [totalSlots, setTotalSlots] = useState<number | null>(null);
  const [editing, setEditing] = useState<{ date: string; meal: MealType } | null>(
    null,
  );
  // The slot whose "what got used up?" dialog is open.
  const [cooking, setCooking] = useState<PlanSlot | null>(null);
  // Past days start collapsed; the user can expand one to look back.
  const [expandedPast, setExpandedPast] = useState<Set<string>>(new Set());
  const togglePast = (dateISO: string) =>
    setExpandedPast((prev) => {
      const next = new Set(prev);
      if (next.has(dateISO)) next.delete(dateISO);
      else next.add(dateISO);
      return next;
    });

  useEffect(() => {
    if (!confirmingClear) return;
    setTotalSlots(null);
    countPlanSlots().then(setTotalSlots).catch(() => setTotalSlots(0));
  }, [confirmingClear]);

  const recipeById = useMemo(() => {
    const m = new Map<string, Recipe>();
    for (const r of recipes) m.set(r.id, r);
    return m;
  }, [recipes]);

  const slotMap = useMemo(() => {
    const m = new Map<string, PlanSlot>();
    for (const s of slots ?? []) m.set(`${s.date}|${s.meal_type}`, s);
    return m;
  }, [slots]);

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const weekdayFmt = new Intl.DateTimeFormat(i18n.language, { weekday: "short" });
  const rangeFmt = new Intl.DateTimeFormat(i18n.language, {
    month: "short",
    day: "numeric",
  });
  const todayISO = formatISO(new Date());

  // Days that have already passed sink to the bottom (and render collapsed).
  const orderedDays = [
    ...days.filter((d) => formatISO(d) >= todayISO),
    ...days.filter((d) => formatISO(d) < todayISO),
  ];

  const editingSlot =
    editing != null
      ? (slotMap.get(`${editing.date}|${editing.meal}`) ?? null)
      : null;

  const renderSlot = (dateISO: string, meal: MealType) => {
    const slot = slotMap.get(`${dateISO}|${meal}`);
    if (!slot) {
      return (
        <button
          onClick={() => setEditing({ date: dateISO, meal })}
          className="flex w-full items-center justify-center gap-1 rounded-[0.75rem] border border-dashed border-black/15 py-3 text-xs text-muted-foreground transition-colors hover:bg-white/40"
        >
          <Plus className="h-3.5 w-3.5" />
          {t("planner.plan")}
        </button>
      );
    }

    const firstEntry = slot.recipes.find((r) => recipeById.has(r.recipeId));
    const firstRecipe = firstEntry
      ? recipeById.get(firstEntry.recipeId)
      : undefined;
    const extra = slot.recipes.length - (firstRecipe ? 1 : 0);
    const photo = firstRecipe?.photos[0]?.url;
    // Cooking is only offered once the meal has come round, and only for
    // meals actually cooked at home.
    const cookable =
      slot.cook_home && slot.recipes.length > 0 && dateISO <= todayISO;
    const cooked = slot.cooked_at != null;

    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => setEditing({ date: dateISO, meal })}
        className={cn(
          "group relative cursor-pointer overflow-hidden rounded-[0.75rem] border border-white/60 bg-white/40 text-left",
          cooked && "border-secondary/60",
        )}
      >
        {photo ? (
          <img
            src={photo}
            alt=""
            className={cn("h-28 w-full object-cover", cooked && "opacity-60")}
          />
        ) : (
          <div className="flex h-16 items-center justify-center gap-3 text-muted-foreground">
            {slot.eat_out && <UtensilsCrossed className="h-5 w-5" />}
            {slot.takeaway && <ShoppingBag className="h-5 w-5" />}
          </div>
        )}
        <div className="space-y-1 p-2">
          {firstRecipe && (
            <div className="flex items-baseline gap-1">
              <span className="truncate text-xs font-medium text-foreground">
                <RecipeTitle recipe={firstRecipe} />
              </span>
              {firstEntry && firstEntry.servings > 1 && (
                <span className="shrink-0 text-[10px] font-semibold text-muted-foreground">
                  ×{firstEntry.servings}
                </span>
              )}
              {extra > 0 && (
                <span className="shrink-0 text-[10px] font-semibold text-secondary">
                  +{extra}
                </span>
              )}
            </div>
          )}
          {(slot.eat_out || slot.takeaway) && (
            <div className="flex flex-wrap gap-1">
              {slot.eat_out && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {t("planner.eatOut")}
                </span>
              )}
              {slot.takeaway && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {t("planner.takeaway")}
                </span>
              )}
            </div>
          )}

          {cookable &&
            (cooked ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCooked.mutate({ slotId: slot.id, cooked: false });
                }}
                className="flex w-full items-center justify-center gap-1 rounded-full bg-secondary/20 px-2 py-1 text-[10px] font-semibold text-secondary-foreground transition-colors hover:bg-secondary/30"
                title={t("planner.uncook")}
              >
                <RotateCcw className="h-3 w-3" />
                {t("planner.cooked")}
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCooking(slot);
                }}
                className="flex w-full items-center justify-center gap-1 rounded-full border border-black/10 px-2 py-1 text-[10px] font-semibold text-muted-foreground transition-colors hover:bg-white/60 hover:text-foreground"
              >
                <CookingPot className="h-3 w-3" />
                {t("planner.markCooked")}
              </button>
            ))}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            clearSlot.mutate({ date: dateISO, meal_type: meal });
          }}
          className="absolute right-1.5 top-1.5 rounded-full bg-white/80 p-1 text-muted-foreground opacity-0 shadow-sm transition-opacity hover:text-destructive group-hover:opacity-100"
          aria-label={t("planner.clear")}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">
            {t("planner.subtitle")}
          </p>
          <h1 className="font-headline text-5xl font-medium text-primary sm:text-6xl">
            {t("planner.title")}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setWeekStart((w) => addDays(w, -7))}
            aria-label={t("planner.prevWeek")}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="min-w-40 text-center text-sm font-medium text-muted-foreground">
            {rangeFmt.format(weekStart)} – {rangeFmt.format(addDays(weekStart, 6))}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setWeekStart((w) => addDays(w, 7))}
            aria-label={t("planner.nextWeek")}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirmingClear(true)}
            disabled={clearAll.isPending}
            className="ml-2 gap-1.5"
          >
            <Trash2 className="h-4 w-4" />
            {t("planner.clearAll")}
          </Button>
        </div>
      </header>

      <DinnerTonight />

      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {orderedDays.map((day) => {
          const dateISO = formatISO(day);
          const isToday = dateISO === todayISO;
          const isPast = dateISO < todayISO;
          const collapsed = isPast && !expandedPast.has(dateISO);
          return (
            <div
              key={dateISO}
              className={cn(
                "glass flex flex-col gap-3 rounded-[1.25rem] p-4",
                isPast && "opacity-70",
              )}
            >
              {isPast ? (
                <button
                  onClick={() => togglePast(dateISO)}
                  className="flex items-center justify-between gap-2"
                  aria-expanded={!collapsed}
                >
                  <span className="flex items-center gap-1.5">
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-muted-foreground transition-transform",
                        collapsed && "-rotate-90",
                      )}
                    />
                    <span className="font-headline text-lg capitalize text-muted-foreground">
                      {weekdayFmt.format(day)}
                    </span>
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {day.getDate()}
                  </span>
                </button>
              ) : (
                <div className="flex items-baseline justify-between">
                  <span className="font-headline text-lg capitalize text-foreground">
                    {weekdayFmt.format(day)}
                  </span>
                  <span
                    className={
                      "text-sm " +
                      (isToday
                        ? "font-bold text-secondary"
                        : "text-muted-foreground")
                    }
                  >
                    {day.getDate()}
                  </span>
                </div>
              )}

              {!collapsed &&
                MEALS.map((meal) => (
                  <div key={meal} className="space-y-1">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-outline">
                      {t(MEAL_KEY[meal])}
                    </span>
                    {renderSlot(dateISO, meal)}
                  </div>
                ))}
            </div>
          );
        })}
      </div>

      {editing && (
        <SlotEditor
          open={!!editing}
          onOpenChange={(o) => !o && setEditing(null)}
          date={editing.date}
          mealType={editing.meal}
          mealLabel={t(MEAL_KEY[editing.meal])}
          slot={editingSlot}
        />
      )}

      <ConfirmDialog
        open={confirmingClear}
        onOpenChange={setConfirmingClear}
        title={t("planner.clearAllTitle")}
        description={
          totalSlots == null
            ? t("planner.clearAllCounting")
            : t("planner.clearAllConfirm", { count: totalSlots })
        }
        warning={t("planner.clearAllWarning")}
        confirmLabel={t("planner.clearAllAction")}
        pending={clearAll.isPending}
        onConfirm={async () => {
          await clearAll.mutateAsync();
          setConfirmingClear(false);
        }}
      />

      {cooking && (
        <CookedDialog
          open
          onOpenChange={(o) => !o && setCooking(null)}
          slot={cooking}
          mealLabel={t(MEAL_KEY[cooking.meal_type as MealType])}
        />
      )}
    </div>
  );
}
