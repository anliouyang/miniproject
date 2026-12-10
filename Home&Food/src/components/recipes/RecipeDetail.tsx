import { useTranslation } from "react-i18next";
import { ArrowLeft, Languages, Pencil, Trash2, Sparkles, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { pickField, availableLangs, type Lang } from "@/lib/pick-lang";
import { useCurrentLang, useTranslatedTexts } from "@/hooks/useAutoTranslate";
import type { IngredientLine, Recipe } from "@/types/recipe";

const LANG_SHORT: Record<Lang, string> = { en: "EN", it: "IT", zh: "中文" };

function formatQuantity(line: IngredientLine): string {
  const parts: string[] = [];
  if (line.quantity != null) parts.push(String(line.quantity));
  if (line.unit) parts.push(line.unit);
  return parts.join(" ");
}

type Props = {
  recipe: Recipe;
  onBack: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onAddTranslation?: (lang: Lang) => void;
};

export function RecipeDetail({
  recipe,
  onBack,
  onEdit,
  onDelete,
  onAddTranslation,
}: Props) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.slice(0, 2) as Lang;
  const currentLang = useCurrentLang();

  // A recipe counts as "untranslated" for this language if it has no title in it;
  // then we machine-translate its title/steps/ingredients from English.
  const titleHuman =
    currentLang === "en" ? recipe.title_en : recipe[`title_${currentLang}`];
  const needsMT = currentLang !== "en" && !titleHuman;

  const sources = [
    recipe.title_en,
    recipe.steps_en,
    ...recipe.ingredient_lines.map((l) => l.name_en),
  ];
  const { data: mt, translated } = useTranslatedTexts(sources, needsMT);

  const title = needsMT ? mt[0] : pickField(recipe, "title", lang);
  const stepsRaw = needsMT ? mt[1] : pickField(recipe, "steps", lang);
  const steps = stepsRaw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const ingredientName = (line: IngredientLine, i: number) =>
    needsMT ? mt[2 + i] : pickField(line, "name", lang);

  const langs = availableLangs(recipe, "title");
  const photo = recipe.photos[0]?.url;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-1.5">
          <ArrowLeft className="h-4 w-4" />
          {t("recipes.back")}
        </Button>
        {(onEdit || onDelete) && (
          <div className="flex items-center gap-2">
            {onEdit && (
              <Button variant="ghost" size="sm" onClick={onEdit} className="gap-1.5">
                <Pencil className="h-4 w-4" />
                {t("form.edit")}
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onDelete}
                className="gap-1.5 text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
                {t("form.delete")}
              </Button>
            )}
          </div>
        )}
      </div>

      {photo && (
        <img
          src={photo}
          alt={title}
          className="h-72 w-full rounded-[2rem] object-cover shadow-lg sm:h-96"
        />
      )}

      {/* Auto-translation notice + one-tap way to add a real translation */}
      {needsMT && translated && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[1rem] bg-accent/15 px-4 py-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0" />
            {t("recipes.autoTranslatedFull", { lang: LANG_SHORT[currentLang] })}
          </span>
          {onAddTranslation && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddTranslation(currentLang)}
              className="gap-1"
            >
              <Plus className="h-4 w-4" />
              {t("recipes.addTranslation", { lang: LANG_SHORT[currentLang] })}
            </Button>
          )}
        </div>
      )}

      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-medium leading-tight text-primary sm:text-5xl">
          {title}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          {recipe.tags.map((tag) => (
            <Badge key={tag.id}>{pickField(tag, "label", lang)}</Badge>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-outline">
          <Languages className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-widest">
            {t("recipes.availableIn")}: {langs.map((l) => LANG_SHORT[l]).join(" · ")}
          </span>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_1.4fr]">
        {/* Ingredients — structured entries (quantity / unit / name) */}
        <section className="glass h-fit rounded-[1.5rem] p-6">
          <h2 className="mb-4 font-headline text-2xl text-foreground">
            {t("recipes.ingredients")}
          </h2>
          <ul className="space-y-3">
            {recipe.ingredient_lines.map((line, i) => (
              <li
                key={line.id}
                className="flex items-baseline justify-between gap-4 border-b border-black/5 pb-2 last:border-0"
              >
                <span className="text-foreground">{ingredientName(line, i)}</span>
                <span className="shrink-0 text-sm font-medium text-muted-foreground">
                  {formatQuantity(line)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Method */}
        <section>
          <h2 className="mb-4 font-headline text-2xl text-foreground">
            {t("recipes.method")}
          </h2>
          <ol className="space-y-4">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <p className="pt-1 leading-relaxed text-foreground">
                  {step.replace(/^\d+\.\s*/, "")}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
