import { useQueries, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { translateText } from "@/lib/translate";
import type { Lang } from "@/lib/pick-lang";

export function useCurrentLang(): Lang {
  const { i18n } = useTranslation();
  const l = i18n.language.slice(0, 2);
  return (l === "it" || l === "zh" ? l : "en") as Lang;
}

/**
 * Core: given the English text and the current language's human-entered value,
 * return what to display. Human text wins (`auto:false`); otherwise the English
 * is machine-translated (`auto:true`), showing English while it loads.
 */
export function useTranslatedValue(
  english: string,
  localized: string | null | undefined,
): { text: string; auto: boolean } {
  const lang = useCurrentLang();
  const hasHuman = lang === "en" || (localized != null && localized !== "");

  const query = useQuery({
    queryKey: ["mt", lang, english],
    queryFn: () => translateText(english, lang),
    enabled: !hasHuman && !!english,
    staleTime: Infinity,
  });

  if (hasHuman) return { text: localized ?? english, auto: false };
  const translated = query.data;
  const auto = query.isSuccess && !!translated && translated !== english;
  return { text: translated ?? english, auto };
}

/** Convenience wrapper for rows that use the `<field>_en/_it/_zh` convention. */
export function useTranslatedField(
  row: Record<string, unknown>,
  field: string,
): { text: string; auto: boolean } {
  const lang = useCurrentLang();
  const english = (row[`${field}_en`] as string) ?? "";
  const localized = row[`${field}_${lang}`] as string | null | undefined;
  return useTranslatedValue(english, localized);
}

/**
 * Batch-translate a list of English strings to the current language (used for a
 * recipe's steps + ingredient names in the detail view). Disabled when the
 * current language is English or `enabled` is false.
 */
export function useTranslatedTexts(
  texts: string[],
  enabled: boolean,
): { data: string[]; loading: boolean; translated: boolean } {
  const lang = useCurrentLang();
  const active = enabled && lang !== "en";

  const results = useQueries({
    queries: texts.map((text) => ({
      queryKey: ["mt", lang, text],
      queryFn: () => translateText(text, lang),
      enabled: active && !!text,
      staleTime: Infinity,
    })),
  });

  return {
    data: results.map((r, i) => (r.data as string | undefined) ?? texts[i]),
    loading: results.some((r) => r.isFetching),
    translated:
      active &&
      results.some((r, i) => r.isSuccess && r.data && r.data !== texts[i]),
  };
}
