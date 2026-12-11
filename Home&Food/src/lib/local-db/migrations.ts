/**
 * One-off data migrations for the local store.
 *
 * `load()` already pads a stored row out to the current column list, so a store
 * written before a column existed still comes back complete — with the new
 * column set to null. A migration is what turns those nulls into real values
 * (and repairs any data that only made sense under the old shape).
 */
import { pantryKey } from "@/lib/ingredients";
import type { LocalDb } from "./client";
import type { Row } from "./schema";

/**
 * DEC-009 / RVW-085 — give every shopping-list row its canonical identity.
 *
 * The list used to carry two identities for the same table: the auto path keyed
 * on `ingredientKey(name_en, unit)` and manual rows carried no key at all. The
 * new `item_key` (`pantryKey(name_en)`) makes "one line per ingredient" true
 * globally, but only once existing rows have been given a key and the ones that
 * now collide have been folded together.
 *
 * Rules, exactly as DESIGN fixed them:
 *
 * - **Backfill** every row that has no key yet from its `name_en`.
 * - **De-duplicate** rows that share a key, keeping the **earliest**
 *   (`created_at`, then insertion order) and **preserving a checked state** if
 *   any row in the group carried one — a row already in the trolley must not
 *   come back unticked.
 *
 * Idempotent: a second run finds every key present and no collisions, so it
 * changes nothing. Returns whether it wrote anything.
 */
export function migrateShoppingListKeys(db: LocalDb): boolean {
  const rows = db.rows("shopping_list_items");
  let changed = false;

  // 1. Backfill — only rows the migration has not seen yet.
  for (const row of rows) {
    if (row.item_key != null && String(row.item_key) !== "") continue;
    row.item_key = pantryKey(String(row.name_en ?? ""));
    changed = true;
  }

  // 2. Collapse rows that now resolve to the same ingredient.
  const byKey = new Map<string, Row[]>();
  for (const row of rows) {
    const key = String(row.item_key);
    const group = byKey.get(key);
    if (group) group.push(row);
    else byKey.set(key, [row]);
  }

  const victims: Row[] = [];
  for (const group of byKey.values()) {
    if (group.length < 2) continue;
    // `sort` is stable, so equal timestamps keep their insertion order.
    const ordered = [...group].sort((a, b) =>
      String(a.created_at ?? "").localeCompare(String(b.created_at ?? "")),
    );
    const keeper = ordered[0];
    if (keeper.checked !== true && group.some((r) => r.checked === true)) {
      keeper.checked = true;
      changed = true;
    }
    victims.push(...ordered.slice(1));
  }

  if (victims.length) {
    db.removeRows("shopping_list_items", victims);
    changed = true;
  }

  return changed;
}

/**
 * DEC-009 / RVW-105 — fold old-format dismissal keys onto the canonical key.
 *
 * Before the shopping list moved onto `pantryKey(name_en)`, a refusal was keyed
 * on `ingredientKey(name_en, unit)` — `"<canonical name>|<base unit>"`. The
 * regeneration now compares against name-only keys, so a leftover
 * `"sichuan pepper|"` never matches a desired ingredient and is swept away as
 * stale on the next boot: the user's refused ingredient silently reappears.
 * This is user-visible data loss on upgrade, so the old rows are migrated, not
 * cleared.
 *
 * A collision with an already-migrated row is de-duplicated (one row kept).
 * Idempotent: a key with no unit suffix is left untouched.
 */
export function migrateShoppingDismissalKeys(db: LocalDb): boolean {
  const rows = db.rows("shopping_dismissals");
  let changed = false;

  // 1. Re-key every row that still carries the old `<name>|<unit>` shape.
  for (const row of rows) {
    const key = String(row.item_key ?? "");
    const pipe = key.indexOf("|");
    if (pipe === -1) continue;
    // The canonical name never contains a pipe (it is stripped by
    // `canonicalName`), so everything before it is the name.
    row.item_key = pantryKey(key.slice(0, pipe));
    changed = true;
  }

  // 2. Collapse rows that now resolve to the same key, keeping the first.
  const seen = new Set<string>();
  const victims: Row[] = [];
  for (const row of rows) {
    const key = String(row.item_key ?? "");
    if (seen.has(key)) victims.push(row);
    else seen.add(key);
  }
  if (victims.length) {
    db.removeRows("shopping_dismissals", victims);
    changed = true;
  }

  return changed;
}
