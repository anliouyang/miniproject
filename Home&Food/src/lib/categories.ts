import {
  Carrot,
  Beef,
  Milk,
  Package,
  Snowflake,
  Croissant,
  CupSoda,
  SprayCan,
  Sparkles,
  Globe,
  Boxes,
  Apple,
  Fish,
  Wine,
  Coffee,
  Cookie,
  Egg,
  Leaf,
  Pizza,
  IceCream,
  Candy,
  ShoppingBag,
  Wheat,
  type LucideIcon,
} from "lucide-react";

/** Palette used for category header colors (also offered in the picker). */
export const CATEGORY_PALETTE = [
  "#8b9b8f",
  "#c17a6f",
  "#d8c48a",
  "#b79b6e",
  "#8fa7b3",
  "#cda36a",
  "#7f9b93",
  "#9a94b3",
  "#c58fa6",
  "#c98a63",
];

/** Selectable icons, keyed by a stable string stored on the category. */
export const ICON_OPTIONS: { key: string; Icon: LucideIcon }[] = [
  { key: "carrot", Icon: Carrot },
  { key: "beef", Icon: Beef },
  { key: "fish", Icon: Fish },
  { key: "milk", Icon: Milk },
  { key: "egg", Icon: Egg },
  { key: "package", Icon: Package },
  { key: "wheat", Icon: Wheat },
  { key: "snowflake", Icon: Snowflake },
  { key: "ice-cream", Icon: IceCream },
  { key: "croissant", Icon: Croissant },
  { key: "pizza", Icon: Pizza },
  { key: "cookie", Icon: Cookie },
  { key: "candy", Icon: Candy },
  { key: "cup-soda", Icon: CupSoda },
  { key: "coffee", Icon: Coffee },
  { key: "wine", Icon: Wine },
  { key: "apple", Icon: Apple },
  { key: "leaf", Icon: Leaf },
  { key: "spray-can", Icon: SprayCan },
  { key: "sparkles", Icon: Sparkles },
  { key: "globe", Icon: Globe },
  { key: "shopping-bag", Icon: ShoppingBag },
  { key: "boxes", Icon: Boxes },
];

const ICON_BY_KEY: Record<string, LucideIcon> = Object.fromEntries(
  ICON_OPTIONS.map((o) => [o.key, o.Icon]),
);

/** Fallback icon lookup by the default category names (legacy / null icon). */
const ICON_BY_NAME: Record<string, string> = {
  "Veggie & Fruit": "carrot",
  "Meat & Seafood": "beef",
  "Dairy & Refrigerated": "milk",
  "Shelf-Stable": "package",
  "Frozen Foods": "snowflake",
  "Bakery & Bread": "croissant",
  Beverages: "cup-soda",
  "Cleaning & Household": "spray-can",
  "Personal Care & Hygiene": "sparkles",
  "Exotic & International": "globe",
};

export const DEFAULT_ICON_KEY = "boxes";

/** Resolve the icon component from a stored key, falling back to name → generic. */
export function resolveIcon(
  iconKey: string | null,
  name: string,
): LucideIcon {
  if (iconKey && ICON_BY_KEY[iconKey]) return ICON_BY_KEY[iconKey];
  const byName = ICON_BY_NAME[name];
  if (byName && ICON_BY_KEY[byName]) return ICON_BY_KEY[byName];
  return Boxes;
}
