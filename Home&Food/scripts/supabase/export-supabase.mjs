// Pulls everything out of Supabase onto this laptop: every table as JSON, a
// replayable SQL dump, and every recipe photo from the storage bucket.
//
//   node scripts/export-supabase.mjs          # incremental (skips photos already downloaded)
//   node scripts/export-supabase.mjs --full   # re-download every photo
//
// Output lands in backup/ and is overwritten in place, so running it again just
// refreshes the copy. Nothing is ever written back to Supabase.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createClient } from "@supabase/supabase-js";

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, "..");
const OUT = join(ROOT, "backup");
const FULL = process.argv.includes("--full");

const env = Object.fromEntries(
  readFileSync(join(ROOT, ".env.local"), "utf8")
    .split("\n")
    .filter((l) => l.includes("=") && !l.trimStart().startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
);

const supabase = createClient(
  env.VITE_SUPABASE_URL,
  env.VITE_SUPABASE_ANON_KEY,
);

/**
 * Tables in dependency order — a restore replays this list top to bottom, so
 * parents come before the rows that point at them. The order key just makes
 * repeat exports byte-identical.
 */
const TABLES = [
  { name: "categories", order: "sort_order" },
  { name: "tags", order: "id" },
  { name: "recipes", order: "created_at" },
  { name: "ingredient_lines", order: "id" },
  { name: "recipe_photos", order: "id" },
  { name: "recipe_tags", order: "recipe_id" },
  { name: "plan_slots", order: "date" },
  { name: "plan_slot_recipes", order: "id" },
  { name: "pantry_items", order: "id" },
  { name: "shopping_list_items", order: "created_at" },
  { name: "restaurants", order: "created_at" },
  { name: "restaurant_visits", order: "id" },
  // Pre-normalization snapshot of ingredient_lines. Not part of the app; it has
  // no RLS grant, so it is exported only when reachable.
  { name: "ingredient_lines_backup_2026_08_12", order: "id", optional: true },
];

const BUCKET = "recipe-photos";
const PAGE = 1000;

/** Read a whole table, a page at a time. */
async function fetchAll({ name, order, optional }) {
  const rows = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from(name)
      .select("*")
      .order(order)
      .range(from, from + PAGE - 1);
    if (error) {
      if (optional) return null; // not exposed to the anon key — skip quietly
      throw new Error(`${name}: ${error.message}`);
    }
    rows.push(...data);
    if (data.length < PAGE) break;
  }
  return rows;
}

/** A Postgres literal for one JSON value. */
function literal(value) {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "object")
    return `'${JSON.stringify(value).replace(/'/g, "''")}'::jsonb`;
  return `'${String(value).replace(/'/g, "''")}'`;
}

/** Multi-row INSERTs for one table, idempotent on re-run. */
function insertStatements(table, rows) {
  if (!rows.length) return `-- ${table}: no rows\n`;
  const columns = Object.keys(rows[0]);
  const values = rows
    .map((r) => `  (${columns.map((c) => literal(r[c])).join(", ")})`)
    .join(",\n");
  return (
    `-- ${table}: ${rows.length} row(s)\n` +
    `INSERT INTO public.${table} (${columns.join(", ")}) VALUES\n${values}\n` +
    `ON CONFLICT DO NOTHING;\n`
  );
}

async function exportTables() {
  mkdirSync(join(OUT, "data"), { recursive: true });
  const summary = [];
  let sql =
    "-- KitchenMate data dump\n" +
    `-- Exported ${new Date().toISOString()} from ${env.VITE_SUPABASE_URL}\n` +
    "-- Run schema.sql first, then this file.\n\n";

  for (const table of TABLES) {
    const rows = await fetchAll(table);
    if (rows === null) {
      console.log(`  ~ ${table.name.padEnd(36)} skipped (not readable)`);
      summary.push({ table: table.name, rows: null, note: "not readable" });
      continue;
    }
    writeFileSync(
      join(OUT, "data", `${table.name}.json`),
      JSON.stringify(rows, null, 2) + "\n",
    );
    sql += insertStatements(table.name, rows) + "\n";
    console.log(`  ✓ ${table.name.padEnd(36)} ${String(rows.length).padStart(4)} rows`);
    summary.push({ table: table.name, rows: rows.length });
  }

  writeFileSync(join(OUT, "data.sql"), sql);
  return summary;
}

/**
 * Every object under `prefix`, recursing into folders. Storage `list` mixes
 * real objects and folder placeholders in one response; a folder is the entry
 * with no `id`.
 */
async function listObjects(prefix = "") {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .list(prefix, { limit: 1000, sortBy: { column: "name", order: "asc" } });
  if (error) throw new Error(`storage ${BUCKET}/${prefix}: ${error.message}`);

  const objects = [];
  for (const entry of data) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.id == null) objects.push(...(await listObjects(path)));
    else objects.push({ ...entry, path });
  }
  return objects;
}

async function exportPhotos() {
  const dir = join(OUT, "storage", BUCKET);
  mkdirSync(dir, { recursive: true });

  const objects = await listObjects();

  let downloaded = 0;
  let skipped = 0;
  let bytes = 0;
  for (const object of objects) {
    const target = join(dir, object.path);
    mkdirSync(dirname(target), { recursive: true }); // objects can sit in folders
    const size = object.metadata?.size ?? null;
    // Already have it at the right size? Leave it alone.
    if (!FULL && existsSync(target) && (size == null || statSync(target).size === size)) {
      skipped++;
      bytes += statSync(target).size;
      continue;
    }
    const { data, error: dlErr } = await supabase.storage
      .from(BUCKET)
      .download(object.path);
    if (dlErr) throw new Error(`${object.path}: ${dlErr.message}`);
    const buffer = Buffer.from(await data.arrayBuffer());
    writeFileSync(target, buffer);
    bytes += buffer.length;
    downloaded++;
  }
  console.log(
    `  ✓ ${BUCKET.padEnd(36)} ${objects.length} file(s) — ${downloaded} downloaded, ${skipped} already local`,
  );
  return { bucket: BUCKET, files: objects.length, downloaded, skipped, bytes };
}

console.log(`\nExporting ${env.VITE_SUPABASE_URL}\n         → ${OUT}\n`);
console.log("Tables");
const tables = await exportTables();
console.log("\nStorage");
const storage = await exportPhotos();

writeFileSync(
  join(OUT, "manifest.json"),
  JSON.stringify(
    {
      exported_at: new Date().toISOString(),
      source: env.VITE_SUPABASE_URL,
      tables,
      storage,
    },
    null,
    2,
  ) + "\n",
);

const rowTotal = tables.reduce((n, t) => n + (t.rows ?? 0), 0);
console.log(
  `\nDone — ${rowTotal} rows across ${tables.filter((t) => t.rows !== null).length} tables, ` +
    `${storage.files} photos (${(storage.bytes / 1024 / 1024).toFixed(1)} MB).\n`,
);
