export type Lang = "en" | "it" | "zh";

/**
 * Recipe content is stored per-language in `_en` / `_it` / `_zh` columns.
 * English is always present and is the fallback when the current interface
 * language has no content (PRD §6). This is separate from interface i18n.
 */
export function pickField<
  T extends Record<string, unknown>,
  F extends string,
>(row: T, field: F, lang: Lang): string {
  const localized = row[`${field}_${lang}`] as string | null | undefined;
  const english = row[`${field}_en`] as string;
  return localized ?? english;
}

/** Which of the three languages actually have content for a given field. */
export function availableLangs<T extends Record<string, unknown>>(
  row: T,
  field: string,
): Lang[] {
  const langs: Lang[] = ["en", "it", "zh"];
  return langs.filter((l) => {
    const v = row[`${field}_${l}`] as string | null | undefined;
    return v != null && v !== "";
  });
}
