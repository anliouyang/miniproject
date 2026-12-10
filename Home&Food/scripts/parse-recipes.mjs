// Parses DataLoad/Recipes1.md into structured recipes.
// Run with:  node scripts/parse-recipes.mjs [--json]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, "..");

const hasCJK = (s) => /[㐀-鿿　-〿]/.test(s);

/** Map a section heading to a cuisine tag label (null = leave untagged). */
function cuisineFor(section) {
  if (/Chinese Dishes/i.test(section)) return "Chinese";
  if (/Italian Dishes/i.test(section)) return "Italian";
  if (/Pan-European/i.test(section)) return "Pan-European";
  if (/Pan-Asian/i.test(section)) return "Pan-Asian";
  return null; // e.g. "Breads, Pastries & Flatbreads" is a type, not a cuisine
}

/** "### 25. Ragù Pasta / Pasta al Ragù / 肉酱意面" → titles per language. */
function parseTitle(heading) {
  const withoutNum = heading.replace(/^###\s*\d+\.\s*/, "").trim();
  const parts = withoutNum.split(" / ").map((p) => p.trim()).filter(Boolean);
  const en = parts[0] ?? "";
  let it = null;
  let zh = null;
  for (const p of parts.slice(1)) {
    if (hasCJK(p)) {
      if (!zh) zh = p; // first Chinese wins (a few have an alternate name)
    } else if (!it) {
      it = p;
    }
  }
  return { en, it, zh };
}

/**
 * "Noodles – 200g" → { name: "Noodles", quantity: 200, unit: "g" }
 * Anything that doesn't parse cleanly keeps the full text as the name and
 * leaves quantity/unit empty.
 */
/** "Dark soy sauce (老抽)" → "Dark soy sauce" (keeps pantry matching clean). */
function stripParenCJK(name) {
  return name.replace(/\s*[（(][^)）]*[)）]\s*$/u, (m) =>
    hasCJK(m) ? "" : m,
  ).trim();
}

// Trailing prep notes are described in the steps; dropping them keeps the
// ingredient name clean so pantry matching works ("Garlic, minced" → "Garlic").
const PREP =
  /,\s*(minced|chopped|finely chopped|sliced|thinly sliced|diced|grated|crushed|shredded|cubed|julienned|halved|quartered|beaten|peeled|torn|rinsed|drained)\.?$/i;
const stripPrep = (s) => s.replace(PREP, "").trim();

function parseIngredient(cell) {
  const text = cell.trim();
  const dash = text.indexOf("–") >= 0 ? "–" : text.indexOf(" - ") >= 0 ? " - " : null;
  if (!dash) {
    // e.g. "2 spice cubes" → quantity 2, name "spice cubes"
    const lead = text.match(/^(\d+(?:[./]\d+)?)\s+(.+)$/);
    if (lead) {
      const n = lead[1].includes("/")
        ? lead[1].split("/").map(Number).reduce((a, b) => a / b)
        : Number(lead[1]);
      return {
        name: stripPrep(stripParenCJK(lead[2])),
        quantity: Number.isFinite(n) ? n : null,
        unit: null,
      };
    }
    return { name: stripPrep(stripParenCJK(text)), quantity: null, unit: null };
  }

  const idx = text.indexOf(dash);
  const name = stripPrep(stripParenCJK(text.slice(0, idx).trim()));
  const amount = text.slice(idx + dash.length).trim();

  // leading number (incl. fractions / decimals) + optional unit word
  const m = amount.match(
    /^(\d+(?:[./]\d+)?)\s*([A-Za-zÀ-ÿ]+)?/,
  );
  if (!name || !m) return { name: text, quantity: null, unit: null };

  let quantity = null;
  const raw = m[1];
  if (raw.includes("/")) {
    const [a, b] = raw.split("/").map(Number);
    if (b) quantity = a / b;
  } else {
    quantity = Number(raw);
  }
  if (!Number.isFinite(quantity)) quantity = null;

  const unit = (m[2] || "").trim() || null;
  return { name, quantity, unit };
}

/** Split a markdown table row into trimmed cells. */
const cells = (line) =>
  line.split("|").slice(1, -1).map((c) => c.trim());

export function parseRecipes() {
  const md = readFileSync(join(ROOT, "DataLoad/Recipes1.md"), "utf8");
  const lines = md.split("\n");

  const recipes = [];
  let section = "";
  let cur = null;
  let mode = null; // "ing" | "steps"

  for (const line of lines) {
    if (line.startsWith("## ")) {
      section = line.slice(3).trim();
      continue;
    }
    if (line.startsWith("### ")) {
      if (cur) recipes.push(cur);
      const num = Number(line.match(/^###\s*(\d+)\./)?.[1] ?? 0);
      cur = {
        num,
        section,
        cuisine: cuisineFor(section),
        ...parseTitle(line),
        ingredients: [],
        steps: { en: [], it: [], zh: [] },
      };
      mode = null;
      continue;
    }
    if (!cur) continue;

    if (/^\*\*Ingredients/i.test(line)) { mode = "ing"; continue; }
    if (/^\*\*Steps/i.test(line)) { mode = "steps"; continue; }

    if (!line.startsWith("|")) continue;
    const c = cells(line);
    // skip header + separator rows
    if (c[0] === "English" || c[0] === "#" || /^-+$/.test(c[0] ?? "")) continue;

    if (mode === "ing" && c.length >= 3) {
      const en = parseIngredient(c[0]);
      const it = parseIngredient(c[1]);
      const zh = parseIngredient(c[2]);
      if (!en.name) continue;
      cur.ingredients.push({
        name_en: en.name,
        name_it: it.name || null,
        name_zh: zh.name || null,
        quantity: en.quantity,
        unit: en.unit,
      });
    } else if (mode === "steps" && c.length >= 4) {
      cur.steps.en.push(c[1]);
      cur.steps.it.push(c[2]);
      cur.steps.zh.push(c[3]);
    }
  }
  if (cur) recipes.push(cur);
  return recipes;
}

const joinSteps = (arr) =>
  arr.filter(Boolean).map((s, i) => `${i + 1}. ${s}`).join("\n");
export { joinSteps };

// Only run the CLI report when this file is executed directly.
const isMain = (process.argv[1] ?? "").endsWith("parse-recipes.mjs");
if (isMain && process.argv.includes("--json")) {
  console.log(JSON.stringify(parseRecipes(), null, 2));
} else if (isMain) {
  const rs = parseRecipes();
  console.log(`recipes: ${rs.length}`);
  console.log(
    `ingredient lines: ${rs.reduce((n, r) => n + r.ingredients.length, 0)}`,
  );
  const noZh = rs.filter((r) => !r.zh).map((r) => r.num);
  const noIt = rs.filter((r) => !r.it).map((r) => r.num);
  console.log(`missing zh title: [${noZh}]`);
  console.log(`missing it title: [${noIt}]`);
  console.log(`untagged cuisine: [${rs.filter((r) => !r.cuisine).map((r) => r.num)}]`);
  const badSteps = rs.filter(
    (r) => r.steps.en.length === 0 || r.steps.en.length !== r.steps.zh.length,
  );
  console.log(`step-count mismatches: [${badSteps.map((r) => r.num)}]`);
  const all = rs.flatMap((r) => r.ingredients);
  const noQty = all.filter((i) => i.quantity == null);
  console.log(`\ningredients without a parsed quantity: ${noQty.length}/${all.length}`);
  console.log(noQty.slice(0, 12).map((i) => "  · " + i.name_en).join("\n"));
  console.log("\n--- sample #1 ---");
  console.log(JSON.stringify(rs[0], null, 2).slice(0, 1200));
}
