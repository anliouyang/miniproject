// Imports the parsed recipes from DataLoad/Recipes1.md into Supabase.
// Run with:  node scripts/import-recipes.mjs           (dry run)
//            node scripts/import-recipes.mjs --write   (actually insert)
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { parseRecipes, joinSteps } from "./parse-recipes.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, "..");
const WRITE = process.argv.includes("--write");

// --- env ---
const env = Object.fromEntries(
  readFileSync(join(ROOT, ".env.local"), "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
);
const supabase = createClient(
  env.VITE_SUPABASE_URL,
  env.VITE_SUPABASE_ANON_KEY,
);

const recipes = parseRecipes();

// --- tag lookup (cuisine) ---
const { data: tags, error: tagErr } = await supabase
  .from("tags")
  .select("id, category, label_en");
if (tagErr) throw tagErr;
const cuisineId = new Map(
  tags.filter((t) => t.category === "cuisine").map((t) => [t.label_en, t.id]),
);

// --- skip anything already imported (idempotent re-runs) ---
const { data: existing, error: exErr } = await supabase
  .from("recipes")
  .select("title_en");
if (exErr) throw exErr;
const existingTitles = new Set(existing.map((r) => r.title_en));

const toImport = recipes.filter((r) => !existingTitles.has(r.en));
const skipped = recipes.filter((r) => existingTitles.has(r.en));

console.log(`parsed:   ${recipes.length}`);
console.log(`skipped:  ${skipped.length} (title already in DB) ${skipped.map((r) => r.en).join(", ")}`);
console.log(`to import: ${toImport.length}`);
console.log(
  `ingredients: ${toImport.reduce((n, r) => n + r.ingredients.length, 0)}`,
);

if (!WRITE) {
  console.log("\n(dry run — pass --write to insert)");
  process.exit(0);
}

// --- insert recipes ---
const recipeRows = toImport.map((r) => ({
  title_en: r.en,
  title_it: r.it,
  title_zh: r.zh,
  steps_en: joinSteps(r.steps.en),
  steps_it: joinSteps(r.steps.it) || null,
  steps_zh: joinSteps(r.steps.zh) || null,
}));

const { data: inserted, error: insErr } = await supabase
  .from("recipes")
  .insert(recipeRows)
  .select("id, title_en");
if (insErr) throw insErr;

const idByTitle = new Map(inserted.map((r) => [r.title_en, r.id]));

// --- ingredient lines ---
const ingRows = [];
for (const r of toImport) {
  const rid = idByTitle.get(r.en);
  if (!rid) continue;
  r.ingredients.forEach((ing, i) => {
    ingRows.push({
      recipe_id: rid,
      sort_order: i,
      quantity: ing.quantity,
      unit: ing.unit,
      name_en: ing.name_en,
      name_it: ing.name_it,
      name_zh: ing.name_zh,
    });
  });
}
for (let i = 0; i < ingRows.length; i += 500) {
  const { error } = await supabase
    .from("ingredient_lines")
    .insert(ingRows.slice(i, i + 500));
  if (error) throw error;
}

// --- cuisine tags ---
const tagRows = [];
for (const r of toImport) {
  const rid = idByTitle.get(r.en);
  const tid = r.cuisine ? cuisineId.get(r.cuisine) : null;
  if (rid && tid) tagRows.push({ recipe_id: rid, tag_id: tid });
}
if (tagRows.length) {
  const { error } = await supabase.from("recipe_tags").insert(tagRows);
  if (error) throw error;
}

console.log(`\ninserted recipes: ${inserted.length}`);
console.log(`inserted ingredient lines: ${ingRows.length}`);
console.log(`inserted cuisine tags: ${tagRows.length}`);
