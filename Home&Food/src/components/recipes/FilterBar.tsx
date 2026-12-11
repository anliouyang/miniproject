import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { pickField, type Lang } from "@/lib/pick-lang";
import type { Tag, TagCategory } from "@/types/recipe";

const CATEGORY_ORDER: TagCategory[] = [
  "cuisine",
  "diet",
  "time_investment",
  "meal_type",
];

type Props = {
  /** The tag catalogue — the options come from here, not from the candidates. */
  tags: Tag[];
  selected: Set<string>;
  onToggle: (tagId: string) => void;
  onClear: () => void;
};

export function FilterBar({ tags, selected, onToggle, onClear }: Props) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.slice(0, 2) as Lang;

  // The options come from the tag catalogue, so a tag stays selectable — and its
  // category stays visible — even when the current candidates carry none of it
  // (DES-007 / DEC-012). Deriving them from the candidates made a selection
  // silently drop its constraint and return a wider list (RVW-043).
  const byCategory = useMemo(() => {
    const groups: Record<TagCategory, Tag[]> = {
      cuisine: [],
      diet: [],
      time_investment: [],
      meal_type: [],
    };
    for (const tag of tags) {
      const cat = tag.category as TagCategory;
      if (groups[cat]) groups[cat].push(tag);
    }
    for (const cat of CATEGORY_ORDER) {
      groups[cat].sort((a, b) =>
        pickField(a, "label", lang).localeCompare(pickField(b, "label", lang)),
      );
    }
    return groups;
  }, [tags, lang]);

  return (
    <div className="space-y-4">
      {CATEGORY_ORDER.map((cat) =>
        byCategory[cat].length === 0 ? null : (
          <div key={cat} className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {t(`filters.${cat}`)}
            </span>
            <div className="flex flex-wrap gap-2">
              {byCategory[cat].map((tag) => {
                const active = selected.has(tag.id);
                return (
                  <button
                    key={tag.id}
                    onClick={() => onToggle(tag.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium backdrop-blur-sm transition-all",
                      active
                        ? "border-primary/20 bg-primary/10 text-primary"
                        : "border-black/10 text-muted-foreground hover:bg-white/40",
                    )}
                  >
                    {active && <Check className="h-4 w-4" />}
                    {pickField(tag, "label", lang)}
                  </button>
                );
              })}
            </div>
          </div>
        ),
      )}

      {selected.size > 0 && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 text-sm font-medium text-terracotta hover:underline"
        >
          <X className="h-4 w-4" />
          {t("recipes.clearFilters")}
        </button>
      )}
    </div>
  );
}
