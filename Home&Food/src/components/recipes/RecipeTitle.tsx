import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";
import { useTranslatedField } from "@/hooks/useAutoTranslate";
import type { Recipe } from "@/types/recipe";

/**
 * Renders a recipe's title in the current language, auto-translating from English
 * when there's no human-entered version. A small ✨ marks machine translations.
 */
export function RecipeTitle({ recipe }: { recipe: Recipe }) {
  const { t } = useTranslation();
  const { text, auto } = useTranslatedField(
    recipe as unknown as Record<string, unknown>,
    "title",
  );
  return (
    <>
      {text}
      {auto && (
        <span
          title={t("recipes.autoTranslated")}
          className="ml-1 inline-flex translate-y-[1px] align-baseline text-muted-foreground/70"
        >
          <Sparkles className="h-3 w-3" />
        </span>
      )}
    </>
  );
}
