/**
 * Turns the shopping list into plain text you can paste into a message.
 *
 * It follows what's on screen: the same shelf order, the same names in the
 * current language, the same quantities. Shelves with nothing on them are left
 * out — an empty heading is noise in a message — and so is the Unfiled section
 * when nothing is unfiled.
 */
import type { Category } from "@/hooks/useCategories";
import type { ShoppingItem } from "@/hooks/useShoppingList";
import { formatMeasure } from "@/lib/ingredients";
import type { Lang } from "@/lib/pick-lang";
import { translateText } from "@/lib/translate";

/** Ticked-off rows are still listed, but marked so the reader can tell. */
const CHECK_MARK = "✓";

/**
 * The same fallback chain the UI's `TranslatedName` uses: the human-entered
 * translation if there is one, otherwise whatever the local index knows,
 * otherwise the English.
 */
async function localize(
  english: string,
  localized: string | null | undefined,
  lang: Lang,
): Promise<string> {
  if (lang === "en") return english;
  if (localized) return localized;
  return translateText(english, lang);
}

type Options = {
  items: ShoppingItem[];
  /** In display order — `useCategories` already sorts by `sort_order`. */
  categories: Category[];
  lang: Lang;
  /** Heading for items with no category, e.g. "Unfiled". */
  unfiledLabel: string;
};

export async function buildShoppingListText({
  items,
  categories,
  lang,
  unfiledLabel,
}: Options): Promise<string> {
  const byCategory = new Map<string | null, ShoppingItem[]>();
  for (const item of items) {
    const group = byCategory.get(item.category_id);
    if (group) group.push(item);
    else byCategory.set(item.category_id, [item]);
  }

  // Shelves in the order they appear on the page, Unfiled last.
  const sections: { heading: Promise<string>; items: ShoppingItem[] }[] = [];
  for (const category of categories) {
    const group = byCategory.get(category.id);
    if (!group?.length) continue;
    sections.push({
      heading: localize(
        category.name,
        lang === "it" ? category.name_it : category.name_zh,
        lang,
      ),
      items: group,
    });
  }
  const unfiled = byCategory.get(null);
  if (unfiled?.length) {
    sections.push({ heading: Promise.resolve(unfiledLabel), items: unfiled });
  }

  const blocks = await Promise.all(
    sections.map(async ({ heading, items: group }) => {
      const lines = await Promise.all(
        group.map(async (item) => {
          const name = await localize(
            item.name_en,
            lang === "it" ? item.name_it : item.name_zh,
            lang,
          );
          const measure = formatMeasure(item.quantity, item.unit);
          return (
            `- ${name}` +
            (measure ? ` ${measure}` : "") +
            (item.checked ? ` ${CHECK_MARK}` : "")
          );
        }),
      );
      return [await heading, ...lines].join("\n");
    }),
  );

  return blocks.join("\n\n");
}
