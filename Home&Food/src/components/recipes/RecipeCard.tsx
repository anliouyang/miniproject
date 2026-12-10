import { useTranslation } from "react-i18next";
import { Languages, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { pickField, availableLangs, type Lang } from "@/lib/pick-lang";
import { RecipeTitle } from "@/components/recipes/RecipeTitle";
import type { Recipe } from "@/types/recipe";

const LANG_SHORT: Record<Lang, string> = { en: "EN", it: "IT", zh: "中文" };

type Props = {
  recipe: Recipe;
  onSelect: (id: string) => void;
  actionLabel?: string;
  selected?: boolean;
};

export function RecipeCard({ recipe, onSelect, actionLabel, selected }: Props) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.slice(0, 2) as Lang;

  const title = pickField(recipe, "title", lang);
  const photo = recipe.photos[0]?.url;
  const langs = availableLangs(recipe, "title");

  return (
    <Card
      className={cn(
        "group flex flex-col overflow-visible pt-4 transition-all duration-300 active:scale-[0.98]",
        selected && "ring-2 ring-secondary",
      )}
    >
      {/* Imagery overflows / sits above the glass panel (DESIGN Components). */}
      <button
        onClick={() => onSelect(recipe.id)}
        className="relative -mt-8 block h-56 w-full px-4 outline-none"
        aria-label={title}
      >
        {photo ? (
          <img
            src={photo}
            alt={title}
            loading="lazy"
            className="h-full w-full rounded-[1.25rem] object-cover shadow-lg transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-[1.25rem] bg-muted text-muted-foreground shadow-lg">
            {title}
          </div>
        )}
        {selected && (
          <span className="absolute right-6 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-md">
            <Check className="h-5 w-5" />
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-4 p-6 pt-4">
        <button
          onClick={() => onSelect(recipe.id)}
          className="text-left font-headline text-2xl leading-tight text-foreground outline-none hover:underline"
        >
          <RecipeTitle recipe={recipe} />
        </button>

        <div className="flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <Badge key={tag.id}>{pickField(tag, "label", lang)}</Badge>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 text-outline">
            <Languages className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-widest">
              {langs.map((l) => LANG_SHORT[l]).join(" · ")}
            </span>
          </div>
          <Button variant="terracotta" onClick={() => onSelect(recipe.id)}>
            {actionLabel ?? t("recipes.viewRecipe")}
          </Button>
        </div>
      </div>
    </Card>
  );
}
