import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { CookingPot } from "lucide-react";
import { FilterBar } from "@/components/recipes/FilterBar";
import { RecipeTitle } from "@/components/recipes/RecipeTitle";
import { useRecipes } from "@/hooks/useRecipes";
import { usePantry } from "@/hooks/usePantry";
import { useCurrentLang } from "@/hooks/useAutoTranslate";
import { pantryKey } from "@/lib/ingredients";
import { recommendDinner } from "@/lib/recommendation";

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
  const { data: recipes = [] } = useRecipes();
  const { data: pantry = [] } = usePantry();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const pantryKeys = useMemo(
    () => new Set(pantry.map((item) => pantryKey(item.name_en))),
    [pantry],
  );

  const dinner = useMemo(
    () => recommendDinner({ recipes, selected, pantryKeys, lang, limit: LIMIT }),
    [recipes, selected, pantryKeys, lang],
  );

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
        recipes={recipes}
        selected={selected}
        onToggle={toggle}
        onClear={() => setSelected(new Set())}
      />

      {dinner.length === 0 ? (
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
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
