// Uploads the recipe photos in DataLoad/images to the recipe-photos bucket and
// attaches them to the matching recipe (matched by the NN_ filename prefix).
// Run with:  node scripts/upload-images.mjs --write
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { parseRecipes } from "./parse-recipes.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, "..");
const WRITE = process.argv.includes("--write");

const env = Object.fromEntries(
  readFileSync(join(ROOT, ".env.local"), "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
);
const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY);

const imgDir = join(ROOT, "DataLoad/images");
const files = readdirSync(imgDir).filter((f) => /\.(jpg|jpeg|png)$/i.test(f));

const byNum = new Map(parseRecipes().map((r) => [r.num, r]));

for (const file of files) {
  const num = Number(file.match(/^(\d+)/)?.[1]);
  const recipe = byNum.get(num);
  if (!recipe) {
    console.log(`skip ${file} — no recipe #${num}`);
    continue;
  }

  const { data: rows, error: findErr } = await supabase
    .from("recipes")
    .select("id, title_en")
    .eq("title_en", recipe.en)
    .limit(1);
  if (findErr) throw findErr;
  if (!rows?.length) {
    console.log(`skip ${file} — "${recipe.en}" not in DB`);
    continue;
  }
  const recipeId = rows[0].id;

  console.log(`${file}  →  #${num} ${recipe.en}`);
  if (!WRITE) continue;

  const body = readFileSync(join(imgDir, file));
  const path = `import/${file}`;
  const { error: upErr } = await supabase.storage
    .from("recipe-photos")
    .upload(path, body, { contentType: "image/jpeg", upsert: true });
  if (upErr) throw upErr;

  const { data: pub } = supabase.storage
    .from("recipe-photos")
    .getPublicUrl(path);

  // Real photo becomes the cover; drop any placeholder stock image.
  await supabase.from("recipe_photos").delete().eq("recipe_id", recipeId);
  const { error: insErr } = await supabase
    .from("recipe_photos")
    .insert({ recipe_id: recipeId, url: pub.publicUrl, sort_order: 0 });
  if (insErr) throw insErr;
}

console.log(WRITE ? "\ndone" : "\n(dry run — pass --write)");
