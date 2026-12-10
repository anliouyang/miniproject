/**
 * Canonical forms for ingredient names, units and quantities.
 *
 * Recipes are typed by hand in three languages, so the same thing arrives
 * spelled a dozen ways: "Carrot"/"carrot", "egg"/"eggs", "Spring onion"/
 * "Spring onions", `500 克` vs `500 g`, `2 cloves` vs `1 clove`. The shopping
 * list merges lines and the pantry excludes them by *exact* string match, so
 * every one of those variants used to become its own row.
 *
 * Everything here is about the **key** used for matching. The text shown to the
 * user is always the original `name_en`/`name_it`/`name_zh` — normalization is
 * never written back into what gets displayed.
 */

import type { Category } from "@/hooks/useCategories";

/* ------------------------------------------------------------------ units */

/**
 * Unit spellings → one canonical token. Chinese and Italian measures land on
 * the same token as their English equivalent so a recipe written in either
 * language merges with one written in English.
 */
const UNIT_ALIASES: Record<string, string> = {
  // mass
  g: "g", gr: "g", gm: "g", gram: "g", grams: "g",
  gramme: "g", grammes: "g", grammo: "g", grammi: "g", 克: "g", 公克: "g",
  kg: "kg", kgs: "kg", kilo: "kg", kilos: "kg", kilogram: "kg",
  kilograms: "kg", chilo: "kg", 千克: "kg", 公斤: "kg",
  oz: "oz", ounce: "oz", ounces: "oz",
  lb: "lb", lbs: "lb", pound: "lb", pounds: "lb",

  // volume
  ml: "ml", mls: "ml", milliliter: "ml", milliliters: "ml",
  millilitre: "ml", millilitres: "ml", cc: "ml", 毫升: "ml",
  l: "l", lt: "l", litre: "l", litres: "l", liter: "l", liters: "l",
  litro: "l", litri: "l", 升: "l",
  cup: "cup", cups: "cup", 杯: "cup",
  tbsp: "tbsp", tbs: "tbsp", tbsps: "tbsp", tablespoon: "tbsp",
  tablespoons: "tbsp", 汤匙: "tbsp", 湯匙: "tbsp", 大匙: "tbsp", 大勺: "tbsp",
  tsp: "tsp", tsps: "tsp", teaspoon: "tsp", teaspoons: "tsp",
  茶匙: "tsp", 小匙: "tsp", 小勺: "tsp",

  // shape / packaging
  clove: "clove", cloves: "clove", spicchio: "clove", spicchi: "clove", 瓣: "clove",
  stalk: "stalk", stalks: "stalk", stick: "stalk", sticks: "stalk", 根: "stalk",
  slice: "slice", slices: "slice", fetta: "slice", fette: "slice", 片: "slice",
  can: "can", cans: "can", tin: "can", tins: "can", jar: "can", jars: "can",
  barattolo: "can", 罐: "can",
  pack: "pack", packs: "pack", packet: "pack", packets: "pack", 包: "pack",
  bunch: "bunch", bunches: "bunch", mazzo: "bunch", 束: "bunch",
  head: "head", heads: "head", 颗: "head", 棵: "head",
  bottle: "bottle", bottles: "bottle", 瓶: "bottle",
  bag: "bag", bags: "bag", 袋: "bag",
  box: "box", boxes: "box", 盒: "box",
  block: "block", blocks: "block", 块: "block", 塊: "block",
  sheet: "sheet", sheets: "sheet", 张: "sheet", 張: "sheet",
  leaf: "leaf", leaves: "leaf", foglia: "leaf", foglie: "leaf", 叶: "leaf",
  sprig: "sprig", sprigs: "sprig",

  // rough measures
  handful: "handful", handfuls: "handful", 把: "handful",
  pinch: "pinch", pinches: "pinch", pizzico: "pinch", 撮: "pinch",
  dash: "dash", dashes: "dash",
  drop: "drop", drops: "drop", 滴: "drop",
};

/**
 * Units that only ever mean "this many of the thing". Dropped entirely so
 * `1 个 egg`, `2 pieces`, `2 large` and a bare `2` all land on the same row.
 */
const COUNT_UNITS = new Set([
  "pc", "pcs", "piece", "pieces", "each", "whole", "unit", "units",
  "item", "items", "pezzo", "pezzi", "large", "small", "medium", "big",
  "个", "個", "只", "隻", "条", "條", "份", "枚",
]);

/** Canonical units that are just a scaled version of another unit. */
const UNIT_SCALE: Record<string, { base: string; factor: number }> = {
  kg: { base: "g", factor: 1000 },
  l: { base: "ml", factor: 1000 },
};

/**
 * One canonical token for a written unit, or null for "no unit" (unmeasured,
 * or a pure count). Scaled units keep their own token here — use
 * {@link toBaseMeasure} to fold `kg` into `g`.
 */
export function canonicalUnit(unit: string | null | undefined): string | null {
  const raw = (unit ?? "").trim().toLowerCase().replace(/\.$/, "");
  if (!raw) return null;
  if (COUNT_UNITS.has(raw)) return null;
  return UNIT_ALIASES[raw] ?? raw;
}

/**
 * Fold a quantity + unit onto its base unit so `1 kg` and `500 g` are summable.
 * Quantities are per-line and already multiplied by the batch count.
 */
export function toBaseMeasure(
  quantity: number | null,
  unit: string | null | undefined,
): { quantity: number | null; unit: string | null } {
  const canonical = canonicalUnit(unit);
  const scale = canonical ? UNIT_SCALE[canonical] : undefined;
  if (!scale) return { quantity, unit: canonical };
  return {
    quantity: quantity == null ? null : quantity * scale.factor,
    unit: scale.base,
  };
}

/**
 * Turn a base-unit amount back into something readable: 1500 g → "1.5 kg",
 * 2000 ml → "2 l". Returns the pieces so callers can style them.
 */
export function formatMeasure(
  quantity: number | null,
  unit: string | null,
): string {
  let qty = quantity;
  let u = unit;
  if (qty != null && u === "g" && qty >= 1000) {
    qty /= 1000;
    u = "kg";
  } else if (qty != null && u === "ml" && qty >= 1000) {
    qty /= 1000;
    u = "l";
  }
  const rounded =
    qty == null ? null : Math.round((qty + Number.EPSILON) * 100) / 100;
  return [rounded, u].filter((v) => v != null && v !== "").join(" ");
}

/* ------------------------------------------------------------------ names */

/** Phrases dropped wholesale before the word-by-word pass. */
const PREP_PHRASES = [
  /\bhard[- ]boiled\b/g,
  /\bsoft[- ]boiled\b/g,
  /\bfree[- ]range\b/g,
  /\bextra[- ]virgin\b/g,
  /\broom[- ]temperature\b/g,
  /\bstore[- ]bought\b/g,
  /\bat room temperature\b/g,
];

/** Trailing clauses that describe *how much* or *why*, not *what*. */
const TRAILING_QUALIFIERS =
  /[,;]?\s*\b(to taste|to serve|to garnish|for garnish|for serving|for the soup|for toasting|for frying|for dusting|optional|divided|as needed|plus more.*|or so)\b\.?$/gi;

/**
 * Preparation words that describe the state an ingredient is used in, not the
 * thing you buy. Words that change the product (`dried`, `smoked`, `canned`,
 * `frozen`, `pickled`, `whole` as in whole milk, `light`/`dark` soy sauce) are
 * deliberately absent — merging those would be wrong.
 */
const PREP_WORDS = new Set([
  "fresh", "freshly", "chopped", "finely", "thinly", "roughly", "coarsely",
  "minced", "sliced", "shredded", "grated", "diced", "cubed", "julienned",
  "cooked", "melted", "softened", "boiled", "fried", "beaten", "mashed",
  "peeled", "trimmed", "rinsed", "drained", "washed", "cleaned",
  "ripe", "raw", "large", "small", "medium", "extra", "optional",
  "a", "an", "the", "of",
]);

/** Plurals the generic rules below get wrong. */
const IRREGULAR_PLURALS: Record<string, string> = {
  leaves: "leaf", loaves: "loaf", knives: "knife", halves: "half",
  shelves: "shelf", potatoes: "potato", tomatoes: "tomato", mangoes: "mango",
  chilies: "chili", chillies: "chilli", chilis: "chili", chiles: "chili",
  anchovies: "anchovy", berries: "berry", cherries: "cherry",
  strawberries: "strawberry", blueberries: "blueberry",
  raspberries: "raspberry", cranberries: "cranberry", pastries: "pastry",
  patties: "patty", geese: "goose", greens: "greens", oats: "oats",
  noodles: "noodle", peas: "pea", beans: "bean",
};

/** Different words for the same shopping-list line. */
const NAME_SYNONYMS: [RegExp, string][] = [
  [/\bchilli\b/g, "chili"],
  [/\bchile\b/g, "chili"],
  [/\bcilantro\b/g, "coriander"],
  [/\bscallion\b/g, "spring onion"],
  [/\bgreen onion\b/g, "spring onion"],
  [/\bcourgette\b/g, "zucchini"],
  [/\baubergine\b/g, "eggplant"],
  [/\bcapsicum\b/g, "bell pepper"],
  [/\bprawn\b/g, "shrimp"],
  [/\bgarbanzo\b/g, "chickpea"],
  [/\byoghurt\b/g, "yogurt"],
  [/\bpeppercorn\b/g, "pepper"],
  [/\bcorn flour\b/g, "cornstarch"],
  [/\bcorn starch\b/g, "cornstarch"],
];

function singularize(word: string): string {
  const irregular = IRREGULAR_PLURALS[word];
  if (irregular) return irregular;
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 4 && word.endsWith("oes")) return word.slice(0, -2);
  if (word.length > 4 && /(ches|shes|sses|xes|zes)$/.test(word))
    return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !/(ss|us|is)$/.test(word))
    return word.slice(0, -1);
  return word;
}

/**
 * The matching key for an ingredient name: lowercase, no parentheticals, no
 * trailing "to taste"-style clauses, no preparation words, last word
 * singularized, synonyms folded together.
 *
 * "Fresh spinach", "Spinach" and "spinach, chopped" all become `spinach`.
 * Never returns an empty string — a name made entirely of stripped words falls
 * back to its own lowercase form.
 */
export function canonicalName(name: string): string {
  const original = name.trim().toLowerCase();
  if (!original) return "";

  let text = original
    .normalize("NFKC")
    .replace(/[’‘]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/\([^)]*\)/g, " ") // "coriander (cilantro)" → "coriander"
    .replace(TRAILING_QUALIFIERS, " ");

  for (const phrase of PREP_PHRASES) text = text.replace(phrase, " ");

  const words = text
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .split(/[\s-]+/)
    .filter(Boolean)
    .filter((w) => !PREP_WORDS.has(w));

  if (!words.length) return original;

  words[words.length - 1] = singularize(words[words.length - 1]);
  let joined = words.join(" ");
  for (const [pattern, replacement] of NAME_SYNONYMS)
    joined = joined.replace(pattern, replacement);

  return joined.trim() || original;
}

/**
 * The key a shopping-list row is merged on: canonical name + base unit.
 * Quantity is not part of it — same thing, same unit means one line with the
 * quantities summed.
 */
export function ingredientKey(
  name: string,
  unit: string | null | undefined,
): string {
  const { unit: base } = toBaseMeasure(null, unit);
  return `${canonicalName(name)}|${base ?? ""}`;
}

/** The key the pantry is matched on — name only, units are irrelevant there. */
export function pantryKey(name: string): string {
  return canonicalName(name);
}

/* ------------------------------------------------------- categorisation */

/**
 * Keyword → default category name. Matching is longest-keyword-wins, so
 * "chili oil" beats both "chili" and "oil" without depending on order here.
 * Category names are matched against `categories.name` (the English column);
 * a rule pointing at a category the household deleted is simply skipped.
 */
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  "Veggie & Fruit": [
    "onion", "spring onion", "shallot", "leek", "garlic", "ginger", "carrot",
    "potato", "sweet potato", "tomato", "cucumber", "lettuce", "salad",
    "spinach", "cabbage", "napa cabbage", "bok choy", "pak choi", "broccoli",
    "cauliflower", "mushroom", "bell pepper", "chili", "chili pepper",
    "zucchini", "eggplant", "avocado", "celery", "radish", "beetroot",
    "pumpkin", "squash", "corn", "sweet corn", "bean sprout", "asparagus",
    "green bean", "pea", "coriander", "parsley", "chive", "mint", "dill",
    "lemon", "lime", "orange", "apple", "banana", "mango", "pear", "grape",
    "berry", "strawberry", "blueberry", "peach", "melon", "watermelon",
    "pineapple", "kiwi", "lemon zest", "lemon juice", "lime juice",
    "greens", "leafy green", "herb", "sage leaf", "basil leaf", "thai basil",
    "vegetable", "mixed vegetable", "fruit",
  ],
  "Meat & Seafood": [
    "chicken", "chicken breast", "chicken thigh", "chicken wing", "beef",
    "beef chuck", "beef strip", "pork", "pork belly", "pork loin", "pork rib",
    "lamb", "veal", "duck", "turkey", "mince", "minced meat", "meat",
    "meatball", "bacon", "ham", "sausage", "salami", "prosciutto", "steak",
    "cutlet", "bone", "fish", "fish fillet", "salmon", "cod", "sea bass",
    "shrimp", "prawn", "squid", "octopus", "clam", "mussel", "scallop",
    "seafood", "seafood mix", "crab", "lobster", "deli meat",
  ],
  "Dairy & Refrigerated": [
    "milk", "whole milk", "uht milk", "cream", "sour cream", "butter",
    "cheese", "mozzarella", "parmesan", "ricotta", "mascarpone", "feta",
    "cheddar", "gorgonzola", "yogurt", "greek yogurt", "egg", "egg white",
    "egg yolk", "creme fraiche", "buttermilk", "kimchi",
  ],
  "Sauces & Condiments": [
    "sauce", "soy sauce", "light soy sauce", "dark soy sauce", "oyster sauce",
    "fish sauce", "hoisin sauce", "okonomiyaki sauce", "marinara sauce",
    "tomato passata", "passata", "ketchup", "mustard", "mayonnaise",
    "japanese mayonnaise", "vinegar", "black vinegar", "balsamic",
    "oil", "olive oil", "sesame oil", "vegetable oil", "sunflower oil",
    "chili oil", "cooking oil", "peanut oil", "paste", "sesame paste",
    "soybean paste", "sweet bean sauce", "doubanjiang", "gochujang", "miso",
    "curry paste", "chili crisp", "chili bean paste", "jam", "honey", "syrup",
    "dressing", "cooking wine", "shaoxing", "mirin", "sake", "dipping sauce",
  ],
  "Noodles & Grains": [
    "rice", "white rice", "sushi rice", "arborio rice", "risotto rice",
    "cooked rice", "noodle", "rice noodle", "flat noodle", "pasta",
    "spaghetti", "linguine", "fusilli", "penne", "cavatappi", "macaroni",
    "lasagna", "lasagna sheet", "tortellini", "ravioli", "udon", "ramen",
    "vermicelli", "couscous", "quinoa", "oat", "barley", "breadcrumb",
    "polenta", "grain",
  ],
  "Bakery & Bread": [
    "bread", "bread slice", "baguette", "bun", "burger bun", "hot dog bun",
    "toast", "croissant", "brioche", "tortilla", "tortilla wrap", "wrap",
    "pita", "bagel", "focaccia", "muffin", "pastry",
  ],
  "Frozen Foods": [
    "frozen", "ice cream", "dumpling", "dumpling wrapper", "wonton",
    "wonton wrapper", "wrapper", "gyoza", "spring roll", "nugget",
    "fish finger", "fish nugget", "fries", "chip", "patty", "burger patty",
    "baozi", "rice cake slice", "puff pastry", "edamame",
  ],
  "Baking & Staples": [
    "flour", "plain flour", "bread flour", "sugar", "brown sugar",
    "icing sugar", "yeast", "baking powder", "baking soda", "vanilla",
    "vanilla extract", "cocoa", "chocolate chip", "cornstarch", "starch",
    "potato starch", "salt", "gelatine", "condensed milk",
  ],
  "Shelf-Stable": [
    "pepper", "black pepper", "white pepper", "sichuan pepper", "peppercorn",
    "sichuan peppercorn", "cumin", "paprika", "turmeric", "curry powder",
    "curry roux", "curry cube", "five-spice", "five spice powder",
    "thirteen-spice", "chili flake", "chili powder", "garlic powder",
    "onion powder", "bay leaf", "star anise", "cinnamon", "cinnamon stick",
    "clove", "nutmeg", "fennel seed", "sesame seed", "oregano", "basil",
    "thyme", "rosemary", "bouillon", "chicken bouillon", "stock", "broth",
    "chicken broth", "vegetable broth", "dashi", "bonito flake", "seaweed",
    "nori", "kombu", "dried", "dried chili", "canned", "tuna", "bean",
    "chickpea", "lentil", "peanut", "nut", "almond", "walnut", "cashew",
    "seed", "pumpkin seed", "flaxseed", "granola", "cereal", "tofu",
    "silken tofu", "kimchi", "pickle", "pickled radish",
    "pickled mustard green", "olive", "aromatics", "spice", "seasoning",
    "meat tenderiser powder", "gelatin",
  ],
  "Snacks & Beverages": [
    "coffee", "tea", "juice", "orange juice", "cola", "coca-cola", "soda",
    "beer", "wine", "white wine", "red wine", "water", "sparkling water",
    "biscuit", "cookie", "cracker", "candy", "chocolate", "crisps", "snack",
    "chocolate truffle", "hard candy",
  ],
  "Cleaning & Household": [
    "detergent", "washing-up liquid", "dish soap", "bleach", "cleaner",
    "sponge", "bin bag", "kitchen roll", "paper towel", "tissue", "foil",
    "cling film", "baking paper",
  ],
  "Personal Care & Hygiene": [
    "shampoo", "conditioner", "soap", "body wash", "toothpaste", "toothbrush",
    "deodorant", "razor", "shower gel", "moisturiser", "sunscreen",
  ],
};

/** Where an ingredient goes when nothing matches — never "Unfiled". */
export const FALLBACK_CATEGORY_NAME = "Shelf-Stable";

/** Flattened rules, longest keyword first so the most specific one wins. */
const CATEGORY_RULES: { keyword: string; category: string; pattern: RegExp }[] =
  Object.entries(CATEGORY_KEYWORDS)
    .flatMap(([category, keywords]) =>
      keywords.map((keyword) => {
        // Matched against a punctuation-stripped haystack, so a keyword like
        // "coca-cola" has to be flattened to "coca cola" here too.
        const flat = keyword
          .toLowerCase()
          .replace(/[^\p{L}\p{N}]+/gu, " ")
          .trim();
        return {
          keyword: flat,
          category,
          pattern: new RegExp(`(^|[^\\p{L}])${flat}([^\\p{L}]|$)`, "u"),
        };
      }),
    )
    .sort((a, b) => b.keyword.length - a.keyword.length);

/**
 * Best-guess category for an ingredient name, as a `categories.id`.
 *
 * Matches keywords against both the raw name and its canonical form, so
 * "Spring onions" hits the "spring onion" rule. Returns the fallback shelf
 * when nothing matches, and null only when the household has no categories at
 * all.
 */
export function guessCategoryId(
  name: string,
  categories: Pick<Category, "id" | "name">[],
): string | null {
  if (!categories.length) return null;
  const byName = new Map(
    categories.map((c) => [c.name.trim().toLowerCase(), c.id]),
  );

  const haystack = `${name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ")} ${canonicalName(name)} `;
  for (const rule of CATEGORY_RULES) {
    if (!rule.pattern.test(haystack)) continue;
    const id = byName.get(rule.category.toLowerCase());
    if (id) return id; // skip rules whose category was deleted
  }

  return byName.get(FALLBACK_CATEGORY_NAME.toLowerCase()) ?? null;
}

/**
 * Category for an item, keeping an explicit choice if there is one. Used
 * wherever a row is created with a possibly-null `category_id`.
 */
export function resolveCategoryId(
  explicit: string | null | undefined,
  name: string,
  categories: Pick<Category, "id" | "name">[],
): string | null {
  return explicit ?? guessCategoryId(name, categories);
}
