/**
 * Refresh `backup/data/*.json` from a file saved out of the app.
 *
 *   npm run backup:refresh -- ~/Downloads/kitchenmate-2026-08-25.json
 *
 * `backup/data` is what the app seeds a new browser from, and what a reset
 * falls back to. It is only as good as its last refresh: on 2026-08-25 the
 * recipe tables were current but `plan_slots`, `pantry_items` and the rest were
 * still the 2026-08-12 export, so a reset restored a two-week-old planner. The
 * old Supabase exporter that used to do this can no longer run — the database
 * is gone — so the app's own "Save a copy" is the way data gets back out.
 *
 * The previous `backup/data` is moved aside first, never overwritten in place.
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(ROOT, "backup", "data");

/**
 * Tables the seed actually reads, mapped to the file they come from.
 *
 * `recipe_photos` is deliberately written to `recipe_photos.local.json`: that
 * is the file `local-db/seed.ts` imports, and its URLs already point at
 * `public/recipe-photos/`. The hosted-URL `recipe_photos.json` is left alone as
 * the historical record.
 */
const FILES = {
  categories: "categories.json",
  tags: "tags.json",
  recipes: "recipes.json",
  ingredient_lines: "ingredient_lines.json",
  recipe_photos: "recipe_photos.local.json",
  recipe_tags: "recipe_tags.json",
  plan_slots: "plan_slots.json",
  plan_slot_recipes: "plan_slot_recipes.json",
  pantry_items: "pantry_items.json",
  shopping_list_items: "shopping_list_items.json",
  restaurants: "restaurants.json",
  restaurant_visits: "restaurant_visits.json",
};

const src = process.argv[2];
if (!src) {
  console.error(
    'Usage: npm run backup:refresh -- <file.json>\n' +
      'Save one from the app first: the database button in the top bar → "Save a copy".',
  );
  process.exit(1);
}

let doc;
try {
  doc = JSON.parse(readFileSync(resolve(src), "utf8"));
} catch (e) {
  console.error(`Could not read ${src}: ${e.message}`);
  process.exit(1);
}
if (doc?.app !== "kitchenmate" || !doc.tables) {
  console.error(`${src} is not a KitchenMate backup.`);
  process.exit(1);
}

// Photos added in the browser are stored as data: URLs on the row itself, so a
// store with a few of them is far larger than the seed ever was. Worth saying
// out loud rather than silently committing megabytes into backup/data.
const inlinePhotos = (doc.tables.recipe_photos ?? []).filter((p) =>
  String(p.url ?? "").startsWith("data:"),
);

const stamp = new Date().toISOString().slice(0, 10);
const archive = join(ROOT, "backup", `data.before-${stamp}`);
mkdirSync(archive, { recursive: true });
for (const name of readdirSync(DATA)) {
  if (name.endsWith(".json")) copyFileSync(join(DATA, name), join(archive, name));
}

let written = 0;
for (const [table, file] of Object.entries(FILES)) {
  const rows = doc.tables[table];
  if (rows == null) {
    console.warn(`  skipped ${table} — not in the file`);
    continue;
  }
  writeFileSync(join(DATA, file), JSON.stringify(rows, null, 2) + "\n");
  console.log(`  ${String(rows.length).padStart(4)} → ${file}`);
  written++;
}

console.log(`\nRefreshed ${written} file(s) in backup/data.`);
console.log(`Previous copies kept in backup/data.before-${stamp}/`);
if (inlinePhotos.length) {
  console.log(
    `\nNote: ${inlinePhotos.length} photo(s) are stored inline as data: URLs and ` +
      "are now part of backup/data. Run `npm run photos` if you would rather they " +
      "were files under public/recipe-photos/.",
  );
}
