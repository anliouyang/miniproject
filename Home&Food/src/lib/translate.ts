import type { Lang } from "@/lib/pick-lang";
import { db } from "@/lib/db";
import type { TableName } from "@/lib/local-db/types";

/**
 * Fills in a name in the current language when the row itself doesn't carry one.
 *
 * This used to POST the text to a third-party translation API. It doesn't any
 * more: the app is entirely local, and the data already contains thousands of
 * aligned translations — every ingredient line, pantry item, category, tag and
 * recipe stores its English, Italian and Chinese side by side. Those pairs are
 * indexed here and looked up directly, which covers the case that actually
 * comes up (the same ingredient written out in one recipe but not another) and
 * is instant besides.
 *
 * Anything the index has never seen comes back unchanged — the same fallback
 * the remote version used when it was offline or rate-limited.
 */

/** `"  Spring   Onions "` and `"spring onions"` must land on the same key. */
const norm = (text: string) => text.trim().toLowerCase().replace(/\s+/g, " ");

const pairKey = (source: Lang, target: Lang, text: string) =>
  `${source}>${target}:${norm(text)}`;

/** Columns that hold the same value in all three languages. */
const SOURCES = [
  { table: "ingredient_lines", en: "name_en", it: "name_it", zh: "name_zh" },
  { table: "pantry_items", en: "name_en", it: "name_it", zh: "name_zh" },
  { table: "shopping_list_items", en: "name_en", it: "name_it", zh: "name_zh" },
  { table: "categories", en: "name", it: "name_it", zh: "name_zh" },
  { table: "tags", en: "label_en", it: "label_it", zh: "label_zh" },
  { table: "recipes", en: "title_en", it: "title_it", zh: "title_zh" },
  { table: "recipes", en: "steps_en", it: "steps_it", zh: "steps_zh" },
] as const;

let index: Map<string, string> | null = null;
let indexRevision = -1;
let building: Promise<Map<string, string>> | null = null;

function record(
  map: Map<string, string>,
  a: Lang,
  b: Lang,
  from: unknown,
  to: unknown,
) {
  if (typeof from !== "string" || typeof to !== "string") return;
  if (!from.trim() || !to.trim()) return;
  // First writer wins, so the earliest row is the stable answer rather than
  // whichever happened to be indexed last.
  const key = pairKey(a, b, from);
  if (!map.has(key)) map.set(key, to);
}

/** Read a whole table as loose rows — the columns differ per source. */
async function rowsOf(table: TableName): Promise<Record<string, unknown>[]> {
  const { data } = await db.from(table).select("*");
  return (data ?? []) as unknown as Record<string, unknown>[];
}

async function build(): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  const tables = await Promise.all(SOURCES.map((s) => rowsOf(s.table)));

  SOURCES.forEach((s, i) => {
    for (const row of tables[i]) {
      const en = row[s.en];
      const it = row[s.it];
      const zh = row[s.zh];
      record(map, "en", "it", en, it);
      record(map, "it", "en", it, en);
      record(map, "en", "zh", en, zh);
      record(map, "zh", "en", zh, en);
      record(map, "it", "zh", it, zh);
      record(map, "zh", "it", zh, it);
    }
  });

  // Anything the old online version already fetched is still in localStorage
  // under `mt:<source>><target>:<text>`. Free, and it would be a shame to lose.
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k?.startsWith("mt:")) continue;
      const value = localStorage.getItem(k);
      const m = /^mt:(en|it|zh)>(en|it|zh):([\s\S]*)$/.exec(k);
      if (m && value) record(map, m[1] as Lang, m[2] as Lang, m[3], value);
    }
  } catch {
    /* storage disabled — the data-derived pairs are enough */
  }

  return map;
}

/**
 * The index is built on first use and reused until something writes to the
 * store — a new pantry item or recipe can add pairs, so a stale index would
 * quietly miss them. Rebuilding only on a revision change keeps the common
 * case (nothing changed) free.
 */
function ready(): Promise<Map<string, string>> {
  const revision = db.local.revision();
  if (index && indexRevision === revision) return Promise.resolve(index);
  if (!building) {
    building = build().then((m) => {
      index = m;
      indexRevision = revision;
      building = null;
      return m;
    });
  }
  return building;
}

/**
 * Translate `text` from `source` (default English) into `target`. Returns the
 * original text when the languages match or nothing in the data covers it.
 */
export async function translateText(
  text: string,
  target: Lang,
  source: Lang = "en",
): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed || target === source) return text;

  const map = await ready();
  return map.get(pairKey(source, target, trimmed)) ?? text;
}
