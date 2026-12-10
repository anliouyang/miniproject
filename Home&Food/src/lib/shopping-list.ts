import { db } from "@/lib/db";
import { formatISO } from "@/lib/date";
import {
  ingredientKey,
  pantryKey,
  toBaseMeasure,
  guessCategoryId,
} from "@/lib/ingredients";

/**
 * Remember that the user took this ingredient off the list, so the next
 * regeneration leaves it off. Keyed exactly like the desired set, so a removal
 * survives the quantity changing when the plan does.
 */
export async function dismissIngredient(
  name_en: string,
  unit: string | null,
): Promise<void> {
  const item_key = ingredientKey(name_en, unit);
  const { error } = await db.from("shopping_dismissals").insert({ item_key });
  // Already refused — nothing more to record.
  if (error && error.code !== "23505") throw error;
}

/** Undo a refusal, so the ingredient is welcome back on the list. */
export async function undismissIngredients(
  rows: { name_en: string; unit: string | null }[],
): Promise<void> {
  if (!rows.length) return;
  const keys = rows.map((r) => ingredientKey(r.name_en, r.unit));
  const { error } = await db
    .from("shopping_dismissals")
    .delete()
    .in("item_key", keys);
  if (error) throw error;
}

/** Sum two quantities; null means "unmeasured" (e.g. to taste). */
function sumQty(a: number | null, b: number | null): number | null {
  if (a == null && b == null) return null;
  return (a ?? 0) + (b ?? 0);
}

type Desired = {
  name_en: string;
  name_it: string | null;
  name_zh: string | null;
  unit: string | null;
  quantity: number | null;
};

/**
 * Rebuild the `auto` portion of the shopping list from the meals still to be
 * cooked, minus the pantry (SPEC/PRD §5.3).
 *
 * Three rules make the list actually track the plan:
 *
 * - **Only meals ahead of you count.** A slot that is in the past, or that has
 *   been marked cooked, no longer puts anything on the list — so dropping a
 *   recipe from the planner drops its ingredients, and last month's dinners
 *   don't keep the list alive forever.
 * - **Matching goes through the canonical forms** in `lib/ingredients`, so
 *   `500 克` and `500 g`, or "Spring onions" and "scallions", are one line.
 * - **Checked rows are left alone.** Once you've ticked something off you have
 *   it in the trolley; regenerating mid-shop must not make it vanish. "Done"
 *   clears them.
 */
export async function regenerateShoppingList(): Promise<void> {
  const today = formatISO(new Date());

  // 1. Meals still ahead: today onward, not yet cooked.
  const { data: slots, error: slotErr } = await db
    .from("plan_slots")
    .select("id")
    .gte("date", today)
    .is("cooked_at", null);
  if (slotErr) throw slotErr;

  // A recipe's total multiplier = the sum of `servings` across every slot it
  // is still planned in.
  const timesById = new Map<string, number>();
  if (slots?.length) {
    const { data: planned, error: plannedErr } = await db
      .from("plan_slot_recipes")
      .select("recipe_id, servings")
      .in(
        "slot_id",
        slots.map((s) => s.id),
      );
    if (plannedErr) throw plannedErr;
    for (const p of planned ?? [])
      timesById.set(p.recipe_id, (timesById.get(p.recipe_id) ?? 0) + p.servings);
  }
  const uniqueIds = [...timesById.keys()];

  // 2. Desired auto set, filtered by pantry, merged on the canonical key.
  const desired = new Map<string, Desired>();
  const [{ data: categories, error: catErr }, { data: pantry, error: panErr }] =
    await Promise.all([
      db.from("categories").select("id, name").order("sort_order"),
      db.from("pantry_items").select("name_en"),
    ]);
  if (catErr) throw catErr;
  if (panErr) throw panErr;

  if (uniqueIds.length) {
    const { data: lines, error: lineErr } = await db
      .from("ingredient_lines")
      .select("recipe_id, name_en, name_it, name_zh, quantity, unit")
      .in("recipe_id", uniqueIds);
    if (lineErr) throw lineErr;

    const pantrySet = new Set((pantry ?? []).map((p) => pantryKey(p.name_en)));
    for (const l of lines ?? []) {
      if (pantrySet.has(pantryKey(l.name_en))) continue;
      const times = timesById.get(l.recipe_id) ?? 1;
      // Scale by the batch count first, then fold kg→g / l→ml so quantities in
      // different-but-equivalent units add up.
      const scaled = l.quantity == null ? null : l.quantity * times;
      const { quantity, unit } = toBaseMeasure(scaled, l.unit);
      const k = ingredientKey(l.name_en, l.unit);
      const cur = desired.get(k);
      if (!cur) {
        desired.set(k, {
          name_en: l.name_en,
          name_it: l.name_it,
          name_zh: l.name_zh,
          unit,
          quantity,
        });
      } else {
        cur.quantity = sumQty(cur.quantity, quantity);
        // Keep whichever translation we have.
        cur.name_it ??= l.name_it;
        cur.name_zh ??= l.name_zh;
      }
    }
  }

  // 2b. Drop anything the user has taken off the list by hand. A refusal only
  //     holds while the ingredient is still wanted: once the plan stops asking
  //     for it the record is cleared, so planning that meal again later brings
  //     the ingredient back rather than silently skipping it forever.
  const { data: dismissals, error: disErr } = await db
    .from("shopping_dismissals")
    .select("id, item_key");
  if (disErr) throw disErr;

  const stale = (dismissals ?? []).filter((d) => !desired.has(d.item_key));
  if (stale.length) {
    const { error } = await db
      .from("shopping_dismissals")
      .delete()
      .in(
        "id",
        stale.map((d) => d.id),
      );
    if (error) throw error;
  }
  for (const d of dismissals ?? []) desired.delete(d.item_key);

  // 3. Existing auto rows, grouped by the same key. Grouping (rather than a
  //    plain Map) matters: rows that collapse onto one key used to shadow each
  //    other, and the shadowed ones could never be updated or removed again.
  const { data: existing, error: exErr } = await db
    .from("shopping_list_items")
    .select("id, name_en, quantity, unit, checked, category_id")
    .eq("source", "auto");
  if (exErr) throw exErr;

  type Row = NonNullable<typeof existing>[number];
  const existingByKey = new Map<string, Row[]>();
  for (const e of existing ?? []) {
    const k = ingredientKey(e.name_en, e.unit);
    const group = existingByKey.get(k);
    if (group) group.push(e);
    else existingByKey.set(k, [e]);
  }

  // 4. Diff → insert new, refresh changed totals, drop what's no longer needed.
  const toInsert: {
    source: string;
    name_en: string;
    name_it: string | null;
    name_zh: string | null;
    quantity: number | null;
    unit: string | null;
    category_id: string | null;
    checked: boolean;
  }[] = [];
  const toUpdate: {
    id: string;
    quantity: number | null;
    unit: string | null;
    category_id: string | null;
  }[] = [];
  const toDelete: string[] = [];

  for (const [k, d] of desired) {
    const group = existingByKey.get(k) ?? [];
    // A ticked-off row already sits in the trolley — leave its quantity alone,
    // but let it hold the key so we don't add a second copy underneath it.
    const keeper = group.find((e) => !e.checked);
    if (!keeper) {
      if (!group.length) {
        toInsert.push({
          source: "auto",
          name_en: d.name_en,
          name_it: d.name_it,
          name_zh: d.name_zh,
          quantity: d.quantity,
          unit: d.unit,
          category_id: guessCategoryId(d.name_en, categories ?? []),
          checked: false,
        });
      }
      continue;
    }

    const needsQty = (keeper.quantity ?? null) !== (d.quantity ?? null);
    const needsUnit = (keeper.unit ?? null) !== (d.unit ?? null);
    const needsCategory = keeper.category_id == null;
    if (needsQty || needsUnit || needsCategory) {
      toUpdate.push({
        id: keeper.id,
        quantity: d.quantity,
        unit: d.unit,
        category_id:
          keeper.category_id ?? guessCategoryId(d.name_en, categories ?? []),
      });
    }
    // Everything else on this key is a duplicate of the keeper.
    for (const dup of group)
      if (dup.id !== keeper.id && !dup.checked) toDelete.push(dup.id);
  }

  for (const [k, group] of existingByKey) {
    if (desired.has(k)) continue;
    for (const row of group) if (!row.checked) toDelete.push(row.id);
  }

  if (toInsert.length) {
    const { error } = await db.from("shopping_list_items").insert(toInsert);
    if (error) throw error;
  }
  for (const u of toUpdate) {
    const { error } = await db
      .from("shopping_list_items")
      .update({ quantity: u.quantity, unit: u.unit, category_id: u.category_id })
      .eq("id", u.id);
    if (error) throw error;
  }
  if (toDelete.length) {
    const { error } = await db
      .from("shopping_list_items")
      .delete()
      .in("id", toDelete);
    if (error) throw error;
  }
}
