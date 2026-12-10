import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";
import { useCurrentLang, useTranslatedValue } from "@/hooks/useAutoTranslate";

type Props = {
  en: string;
  it?: string | null;
  zh?: string | null;
};

/**
 * Shows a pantry / shopping / category name in the current language. Uses the
 * human-entered translation when there is one, otherwise machine-translates the
 * English and marks it with a small ✨.
 */
export function TranslatedName({ en, it, zh }: Props) {
  const { t } = useTranslation();
  const lang = useCurrentLang();
  const localized = lang === "it" ? it : lang === "zh" ? zh : en;
  const { text, auto } = useTranslatedValue(en, localized);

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
