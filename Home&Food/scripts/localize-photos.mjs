// Puts every recipe photo where the local-data app can serve it.
//
//   node scripts/localize-photos.mjs          # incremental
//   node scripts/localize-photos.mjs --full   # re-copy and re-fetch everything
//
// Two jobs:
//
//   1. Copy `backup/storage/recipe-photos/` into `public/recipe-photos/`, which
//      Vite serves at `/recipe-photos/…`. Filenames are preserved, so the seed
//      loader can map a bucket URL onto a local one just by keeping its tail.
//
//   2. Fetch the four Unsplash placeholders that `assign-stock-photos.mjs`
//      handed out. They were never in the Supabase bucket, so the backup has no
//      copy — without this they are the one thing that still needs the network.
//      They land as `unsplash-<recipe_photos.id>.jpg`, which is the name
//      `src/lib/local-db/seed.ts` looks for.
//
// Re-runnable, and it only ever writes into public/. Run it after `npm run
// export` brings down new photos.
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  readdirSync,
  copyFileSync,
  statSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, relative } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = join(here, "..");
const SRC = join(ROOT, "backup", "storage", "recipe-photos");
const OUT = join(ROOT, "public", "recipe-photos");
const PHOTOS = join(ROOT, "backup", "data", "recipe_photos.json");
const LOCAL_PHOTOS = join(ROOT, "backup", "data", "recipe_photos.local.json");
const FULL = process.argv.includes("--full");

if (!existsSync(SRC)) {
  console.error(`No photos at ${relative(ROOT, SRC)} — the backup is missing its storage folder.`);
  process.exit(1);
}

/** Copy the bucket tree across, skipping files already there. */
function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  let copied = 0;
  let skipped = 0;
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) {
      const sub = copyTree(src, dst);
      copied += sub.copied;
      skipped += sub.skipped;
      continue;
    }
    if (!FULL && existsSync(dst) && statSync(dst).size === statSync(src).size) {
      skipped++;
      continue;
    }
    copyFileSync(src, dst);
    copied++;
  }
  return { copied, skipped };
}

const { copied, skipped } = copyTree(SRC, OUT);
console.log(`bucket photos: ${copied} copied, ${skipped} already current`);

// The stock placeholders, which live only at Unsplash.
const rows = JSON.parse(readFileSync(PHOTOS, "utf8"));
const stock = rows.filter((r) => String(r.url).includes("images.unsplash.com"));

let fetched = 0;
let held = 0;
const failed = [];

for (const row of stock) {
  const dst = join(OUT, `unsplash-${row.id}.jpg`);
  if (!FULL && existsSync(dst) && statSync(dst).size > 0) {
    held++;
    continue;
  }
  try {
    const res = await fetch(row.url, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(dst, Buffer.from(await res.arrayBuffer()));
    fetched++;
  } catch (e) {
    failed.push(`${row.id}: ${e.message}`);
  }
}

// The app imports this rather than `recipe_photos.json`, so the hosted URLs
// never reach the bundle — only the paths the app actually loads.
const BUCKET_MARKER = "/storage/v1/object/public/recipe-photos/";
const localized = rows.map((row) => {
  const url = String(row.url);
  const at = url.indexOf(BUCKET_MARKER);
  if (at !== -1) {
    return { ...row, url: `/recipe-photos/${url.slice(at + BUCKET_MARKER.length).split("?")[0]}` };
  }
  if (url.includes("images.unsplash.com")) {
    return { ...row, url: `/recipe-photos/unsplash-${row.id}.jpg` };
  }
  return { ...row };
});
writeFileSync(LOCAL_PHOTOS, JSON.stringify(localized, null, 2) + "\n");

const remote = localized.filter((r) => /^https?:/i.test(r.url)).length;

console.log(`stock photos: ${fetched} fetched, ${held} already here`);
console.log(
  `seed: wrote backup/data/recipe_photos.local.json (${localized.length} rows, ` +
    `${remote} still remote)`,
);
if (failed.length) {
  console.warn(
    `\n${failed.length} stock photo(s) could not be fetched — those recipes will\n` +
      `show a broken image until this runs again with a connection:\n  ` +
      failed.join("\n  "),
  );
}
