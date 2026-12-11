/**
 * The shape of the KitchenMate tables, transcribed from `backup/schema.sql`.
 *
 * The local client needs the same three things Postgres gave us: the column
 * list (so a row never comes back with `undefined` where the UI expects null),
 * the defaults (ids, timestamps, `sort_order`), and the constraints the app
 * actually leans on — the cascades, and the unique indexes whose 23505 the
 * pantry and shopping-list code catches on purpose.
 */

export type Row = Record<string, unknown>;

type Default = () => unknown;

export type TableDef = {
  /** Every column, in schema order. Missing keys are filled with null. */
  columns: string[];
  /**
   * The JSON type of each column that is **not** text. Absent columns are text.
   * Declared only where the seed data or a default proves it, so `validateRow`
   * can never refuse a backup the app itself produced.
   */
  types?: Record<string, "number" | "boolean">;
  /** Identifies a row across copies of the data; used by the backup sync. */
  primaryKey: string[];
  /** Applied on insert when the caller left the column out. */
  defaults?: Record<string, Default>;
  /** Refreshed on every update, the way a Postgres trigger would. */
  touch?: string[];
  /** Unique indexes. A violation raises 23505, as Postgres does. */
  unique?: { name: string; columns: string[]; lower?: boolean }[];
};

const uuid = () => crypto.randomUUID();
const now = () => new Date().toISOString();
const zero = () => 0;
const no = () => false;

export const TABLES: Record<string, TableDef> = {
  categories: {
    primaryKey: ["id"],
    columns: [
      "id", "name", "name_it", "name_zh", "color", "icon", "sort_order",
      "created_at",
    ],
    defaults: { id: uuid, sort_order: zero, created_at: now },
    unique: [{ name: "categories_pkey", columns: ["id"] }],
    types: { sort_order: "number" },
  },

  tags: {
    primaryKey: ["id"],
    columns: ["id", "category", "label_en", "label_it", "label_zh"],
    defaults: { id: uuid },
    unique: [{ name: "tags_pkey", columns: ["id"] }],
  },

  recipes: {
    primaryKey: ["id"],
    columns: [
      "id", "title_en", "title_it", "title_zh", "steps_en", "steps_it",
      "steps_zh", "created_at", "updated_at",
    ],
    defaults: { id: uuid, created_at: now, updated_at: now },
    touch: ["updated_at"],
    unique: [{ name: "recipes_pkey", columns: ["id"] }],
  },

  ingredient_lines: {
    primaryKey: ["id"],
    columns: [
      "id", "recipe_id", "sort_order", "quantity", "unit", "name_en",
      "name_it", "name_zh",
    ],
    defaults: { id: uuid, sort_order: zero },
    unique: [{ name: "ingredient_lines_pkey", columns: ["id"] }],
    types: { sort_order: "number", quantity: "number" },
  },

  recipe_photos: {
    primaryKey: ["id"],
    columns: ["id", "recipe_id", "url", "sort_order"],
    defaults: { id: uuid, sort_order: zero },
    unique: [{ name: "recipe_photos_pkey", columns: ["id"] }],
    types: { sort_order: "number" },
  },

  recipe_tags: {
    primaryKey: ["recipe_id", "tag_id"],
    columns: ["recipe_id", "tag_id"],
    unique: [{ name: "recipe_tags_pkey", columns: ["recipe_id", "tag_id"] }],
  },

  plan_slots: {
    primaryKey: ["id"],
    columns: [
      "id", "date", "meal_type", "eat_out", "takeaway", "cook_home",
      "cooked_at",
    ],
    defaults: { id: uuid, eat_out: no, takeaway: no, cook_home: no },
    types: { eat_out: "boolean", takeaway: "boolean", cook_home: "boolean" },
    unique: [
      { name: "plan_slots_pkey", columns: ["id"] },
      { name: "plan_slots_date_meal_type_key", columns: ["date", "meal_type"] },
    ],
  },

  plan_slot_recipes: {
    primaryKey: ["id"],
    columns: ["id", "slot_id", "recipe_id", "sort_order", "servings"],
    defaults: { id: uuid, sort_order: zero, servings: () => 1 },
    types: { sort_order: "number", servings: "number" },
    unique: [
      { name: "plan_slot_recipes_pkey", columns: ["id"] },
      {
        name: "plan_slot_recipes_slot_id_recipe_id_key",
        columns: ["slot_id", "recipe_id"],
      },
    ],
  },

  pantry_items: {
    primaryKey: ["id"],
    columns: [
      "id", "name_en", "name_it", "name_zh", "category_id", "created_at",
    ],
    defaults: { id: uuid, created_at: now },
    unique: [
      { name: "pantry_items_pkey", columns: ["id"] },
      // The app adds blindly and swallows the 23505 — this index is load-bearing.
      { name: "idx_pantry_items_name_lower", columns: ["name_en"], lower: true },
    ],
  },

  shopping_list_items: {
    primaryKey: ["id"],
    columns: [
      "id", "source", "name_en", "name_it", "name_zh", "quantity", "unit",
      "checked", "category_id", "item_key", "created_at",
    ],
    defaults: { id: uuid, checked: no, created_at: now },
    types: { checked: "boolean" },
    unique: [
      { name: "shopping_list_items_pkey", columns: ["id"] },
      // The canonical identity of the ingredient, `pantryKey(name_en)` — one
      // line per ingredient, globally (DEC-009 / RVW-085). Mirrors the pantry's
      // `idx_pantry_items_name_lower`; a violation is the 23505 the add-missing
      // upsert and the regeneration lean on. NULL keys never collide, so rows
      // written before the migration are left to it (see migrations.ts).
      { name: "idx_shopping_list_items_item_key", columns: ["item_key"] },
    ],
  },

  /**
   * Auto rows the user deleted. Without this the next regeneration puts them
   * straight back, because the meal that wants them is still planned.
   */
  shopping_dismissals: {
    primaryKey: ["id"],
    columns: ["id", "item_key", "created_at"],
    defaults: { id: uuid, created_at: now },
    unique: [
      { name: "shopping_dismissals_pkey", columns: ["id"] },
      { name: "shopping_dismissals_item_key_key", columns: ["item_key"] },
    ],
  },

  restaurants: {
    primaryKey: ["id"],
    columns: ["id", "name", "created_at"],
    defaults: { id: uuid, created_at: now },
    unique: [{ name: "restaurants_pkey", columns: ["id"] }],
  },

  restaurant_visits: {
    primaryKey: ["id"],
    columns: [
      "id", "restaurant_id", "visit_date", "score_location", "score_environment",
      "score_service", "score_pricing", "score_taste", "comments", "created_at",
      "updated_at",
    ],
    defaults: { id: uuid, created_at: now, updated_at: now },
    touch: ["updated_at"],
    unique: [{ name: "restaurant_visits_pkey", columns: ["id"] }],
    types: {
      score_location: "number",
      score_environment: "number",
      score_service: "number",
      score_pricing: "number",
      score_taste: "number",
    },
  },
};

export type TableName = keyof typeof TABLES;

/** How a row is identified when comparing this store against the backup. */
export function rowIdentity(table: string, row: Row): string {
  const pk = TABLES[table]?.primaryKey ?? ["id"];
  return pk.map((c) => String(row[c])).join("\u0000");
}

/**
 * `on delete cascade` / `on delete set null`, keyed by the table being deleted
 * from. Nothing in the app deletes a row whose children it then re-reads
 * without these firing first.
 */
export const CASCADES: Record<
  string,
  { table: string; column: string; action: "cascade" | "set null" }[]
> = {
  recipes: [
    { table: "ingredient_lines", column: "recipe_id", action: "cascade" },
    { table: "recipe_photos", column: "recipe_id", action: "cascade" },
    { table: "recipe_tags", column: "recipe_id", action: "cascade" },
    { table: "plan_slot_recipes", column: "recipe_id", action: "cascade" },
  ],
  tags: [{ table: "recipe_tags", column: "tag_id", action: "cascade" }],
  plan_slots: [
    { table: "plan_slot_recipes", column: "slot_id", action: "cascade" },
  ],
  restaurants: [
    { table: "restaurant_visits", column: "restaurant_id", action: "cascade" },
  ],
  categories: [
    { table: "pantry_items", column: "category_id", action: "set null" },
    { table: "shopping_list_items", column: "category_id", action: "set null" },
  ],
};

/** Embedded selects — `recipes(*, recipe_tags(tags(*)))` and friends. */
export type Relation =
  /** Children pointing back at us: child[column] = parent.id */
  | { kind: "many"; table: string; column: string }
  /** A row we point at: target.id = parent[column] */
  | { kind: "one"; table: string; column: string };

export const RELATIONS: Record<string, Record<string, Relation>> = {
  recipes: {
    ingredient_lines: { kind: "many", table: "ingredient_lines", column: "recipe_id" },
    recipe_photos: { kind: "many", table: "recipe_photos", column: "recipe_id" },
    recipe_tags: { kind: "many", table: "recipe_tags", column: "recipe_id" },
  },
  recipe_tags: {
    tags: { kind: "one", table: "tags", column: "tag_id" },
    recipes: { kind: "one", table: "recipes", column: "recipe_id" },
  },
  plan_slots: {
    plan_slot_recipes: { kind: "many", table: "plan_slot_recipes", column: "slot_id" },
  },
  plan_slot_recipes: {
    recipes: { kind: "one", table: "recipes", column: "recipe_id" },
    plan_slots: { kind: "one", table: "plan_slots", column: "slot_id" },
  },
  restaurants: {
    restaurant_visits: { kind: "many", table: "restaurant_visits", column: "restaurant_id" },
  },
  pantry_items: {
    categories: { kind: "one", table: "categories", column: "category_id" },
  },
  shopping_list_items: {
    categories: { kind: "one", table: "categories", column: "category_id" },
  },
};

/** Fill in defaults and pad the row out to the full column list. */
export function materialize(table: string, input: Row): Row {
  const def = TABLES[table];
  if (!def) throw new Error(`Unknown table "${table}"`);
  const row: Row = {};
  for (const col of def.columns) {
    if (input[col] !== undefined) {
      row[col] = input[col];
    } else if (def.defaults?.[col]) {
      row[col] = def.defaults[col]();
    } else {
      row[col] = null;
    }
  }
  return row;
}

/** Pad a stored/seeded row without inventing values for absent columns. */
export function normalize(table: string, input: Row): Row {
  const def = TABLES[table];
  if (!def) return { ...input };
  const row: Row = {};
  for (const col of def.columns) row[col] = input[col] ?? null;
  return row;
}

/** A backup the app refuses to load, with a message written for its reader. */
export class DamagedBackupError extends Error {}

const PRIMITIVE = new Set(["string", "number", "boolean"]);

/**
 * Refuse a row a backup cannot be trusted to carry.
 *
 * `normalize` (above) *projects* a row — it copies whatever value is present.
 * That is not enough on the restore path: a row holding an object or a list
 * does not merely fail to render, it white-screens the app **and is written
 * first**, so a reload does not clear it (RVW-022). This runs before anything
 * is stored, and its message is deliberately plain — the reader is a cook, not
 * a developer (REQ-007 criterion 1).
 */
export function validateRow(table: string, row: unknown): void {
  const damaged = () =>
    new DamagedBackupError(
      "This file can't be used — one of its saved rows isn't in the right format. Nothing has been changed.",
    );
  if (row === null || typeof row !== "object" || Array.isArray(row)) {
    throw damaged();
  }
  const def = TABLES[table];
  const declared = def?.types;
  const known = new Set(def?.columns ?? []);
  for (const [col, value] of Object.entries(row as Row)) {
    if (value === null || value === undefined) continue;
    // A key the schema does not carry is dropped by `normalize` anyway — it is
    // not a reason to refuse an otherwise valid backup (RVW-228).
    if (def && !known.has(col)) continue;
    const actual = typeof value;
    // A nested value (object or list) is what the renderer cannot survive.
    if (!PRIMITIVE.has(actual)) throw damaged();
    // A declared column must also hold the kind of value it declares.
    const expected = declared?.[col];
    if (expected && actual !== expected) throw damaged();
  }
}
