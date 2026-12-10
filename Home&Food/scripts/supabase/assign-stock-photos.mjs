// Gives every recipe that has no photo a royalty-free Unsplash stock image.
// Each id below was visually checked on a contact sheet before being mapped.
// Run with:  node scripts/assign-stock-photos.mjs          (check only)
//            node scripts/assign-stock-photos.mjs --write
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createClient } from "@supabase/supabase-js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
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

const PHOTO = {
  "Braised Pork Belly Rice": "1504674900247-0877df9cc836",
  "Tomato Beef Stew": "1631292784640-2b24be784d5d",
  "Stir-Fried Pork Strips": "1529042410759-befb1204b468",
  "Ma La Tang (Numbing-Spicy Hot Pot Soup)": "1455619452474-d2be8b1e70cd",
  "Cold Shredded Chicken Noodles": "1608219992759-8d74ed8d76eb",
  "Hot Dry Noodles": "1585032226651-759b368d7246",
  "Coca-Cola Chicken Wings": "1626082927389-6cd097cdc6ec",
  "Spicy Sour Cabbage Stir-Fry": "1414235077428-338989a2e8c0",
  "Spicy and Sour Fish": "1467003909585-2f8a72700288",
  "Dumplings (Jiaozi)": "1563245372-f21724e3856d",
  Wontons: "1555126634-323283e090fa",
  "Mince-Filled Bread": "1521305916504-4a1121188589",
  "Spring Onion Pastry": "1565299624946-b28f40a0ae38",
  "Spicy Tomato and Egg Noodles": "1607330289024-1535c6b4e1c1",
  "Coriander Beef Mince Curry Rice": "1559847844-5315695dadae",
  "Honey Braised Ribs": "1544025162-d76694265947",
  "Hot Pot": "1559561853-08451507cbe7",
  "Hot and Spicy Chicken Stew": "1476718406336-bb5a9690ee2a",
  "Beef Flatbread (Makes 6)": "1552332386-f8dd00dc2f85",
  "Sauce-Glazed Pancake (Jiangxiangbing, makes 3)": "1565299624946-b28f40a0ae38",
  "Banana Bread": "1484723091739-30a097e8f929",
  "Onion Pasta": "1626804475297-41608ea09aeb",
  "Courgette Pasta": "1473093295043-cdd812d0e601",
  "Spinach & Ricotta Lasagna": "1631292784640-2b24be784d5d",
  "Veggie Frittata with Toasted Bread": "1482049016688-2d3e1b311543",
  "Tortellini in Sage Butter": "1608219992759-8d74ed8d76eb",
  "Yogurt Lemon Chicken Wrap": "1552332386-f8dd00dc2f85",
  "Spinach Mushroom Egg Toast": "1525351484163-7529414344d8",
  "Cheese & Cold Cut Sandwich": "1559054663-e8d23213f55c",
  "Salmon & Cucumber Sandwich": "1550547660-d9450f859349",
  "Egg & Cucumber Sandwich": "1571091718767-18b5b1457add",
  "Osaka-Style Cabbage Pancake (Okonomiyaki)": "1506084868230-bb9d95c24759",
  "Thai Basil Mince Rice": "1512058564366-18510be2db19",
  "Katsu Curry Rice": "1603133872878-684f208fb84b",
  "Cream Tomato Curry Rice": "1543826173-70651703c5a4",
  "Seafood Kimchi Pancake": "1533089860892-a7c6f0a88666",
};

const url = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

// Recipes still missing a photo
const { data: recipes, error } = await supabase
  .from("recipes")
  .select("id, title_en");
if (error) throw error;
const { data: photos } = await supabase.from("recipe_photos").select("recipe_id");
const hasPhoto = new Set((photos ?? []).map((p) => p.recipe_id));
const need = recipes.filter((r) => !hasPhoto.has(r.id));

// Verify every distinct URL actually loads before touching the DB.
const distinct = [...new Set(Object.values(PHOTO))];
const bad = [];
await Promise.all(
  distinct.map(async (id) => {
    try {
      const res = await fetch(url(id), { method: "HEAD" });
      if (!res.ok) bad.push(`${id} → HTTP ${res.status}`);
    } catch (e) {
      bad.push(`${id} → ${e.message}`);
    }
  }),
);
console.log(`distinct images: ${distinct.length}, broken: ${bad.length}`);
if (bad.length) console.log(bad.join("\n"));

const missingMap = need.filter((r) => !PHOTO[r.title_en]).map((r) => r.title_en);
console.log(`recipes needing a photo: ${need.length}`);
if (missingMap.length)
  console.log(`NO MAPPING for: ${missingMap.join(" | ")}`);

if (!WRITE) {
  console.log("\n(dry run — pass --write)");
  process.exit(bad.length ? 1 : 0);
}
if (bad.length) {
  console.error("refusing to write while images are broken");
  process.exit(1);
}

const rows = need
  .filter((r) => PHOTO[r.title_en])
  .map((r) => ({ recipe_id: r.id, url: url(PHOTO[r.title_en]), sort_order: 0 }));
const { error: insErr } = await supabase.from("recipe_photos").insert(rows);
if (insErr) throw insErr;
console.log(`\ninserted ${rows.length} photos`);
