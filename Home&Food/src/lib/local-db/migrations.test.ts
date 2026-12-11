/** @vitest-environment jsdom */
import { describe, expect, it } from "vitest";
import { createLocalClient } from "@/lib/local-db/client";
import {
  migrateShoppingListKeys,
  migrateShoppingDismissalKeys,
} from "@/lib/local-db/migrations";
import { pantryKey } from "@/lib/ingredients";

/**
 * The DEC-009 / RVW-085 migration (TASK-004): existing shopping-list rows are
 * given their canonical `item_key` and any that now collide are folded into one.
 *
 * Driven through a fresh client against the real store, so the test exercises
 * the same `LocalDb` the app boots with rather than a re-implementation.
 */

function freshClient() {
  const client = createLocalClient();
  return client;
}

describe("migrateShoppingListKeys — backfill and de-duplication (DEC-009)", () => {
  it("backfills item_key from name_en", async () => {
    const client = freshClient();
    await client.from("shopping_list_items").delete();
    await client
      .from("shopping_list_items")
      .insert({ source: "manual", name_en: "Sichuan pepper", checked: false });

    const changed = migrateShoppingListKeys(client.local.db);

    const rows = client.local.db.rows("shopping_list_items");
    expect(changed).toBe(true);
    expect(rows).toHaveLength(1);
    expect(rows[0].item_key).toBe(pantryKey("Sichuan pepper"));
  });

  it("keeps the earliest row and preserves a checked state when names collide", async () => {
    const client = freshClient();
    await client.from("shopping_list_items").delete();
    // "Scallions" and "Spring onions" fold to one canonical key; the later row
    // is the one already in the trolley.
    await client.from("shopping_list_items").insert([
      {
        id: "early",
        source: "manual",
        name_en: "Scallions",
        checked: false,
        created_at: "2027-01-01T00:00:00.000Z",
      },
      {
        id: "late",
        source: "manual",
        name_en: "Spring onions",
        checked: true,
        created_at: "2027-01-02T00:00:00.000Z",
      },
    ]);

    migrateShoppingListKeys(client.local.db);

    const rows = client.local.db.rows("shopping_list_items");
    expect(rows).toHaveLength(1);
    expect(rows[0].id).toBe("early");
    expect(rows[0].item_key).toBe(pantryKey("Scallions"));
    expect(rows[0].checked).toBe(true);
  });

  it("is idempotent — a second run changes nothing", async () => {
    const client = freshClient();
    await client.from("shopping_list_items").delete();
    await client
      .from("shopping_list_items")
      .insert({ source: "manual", name_en: "Cumin", checked: false });

    expect(migrateShoppingListKeys(client.local.db)).toBe(true);
    expect(migrateShoppingListKeys(client.local.db)).toBe(false);
    expect(client.local.db.rows("shopping_list_items")).toHaveLength(1);
  });
});

describe("migrateShoppingDismissalKeys — old dismissal keys (RVW-105)", () => {
  it("re-keys an old <name>|<unit> dismissal onto the canonical key", async () => {
    const client = freshClient();
    await client.from("shopping_dismissals").delete();
    await client
      .from("shopping_dismissals")
      .insert({ item_key: "sichuan pepper|" });

    const changed = migrateShoppingDismissalKeys(client.local.db);

    const rows = client.local.db.rows("shopping_dismissals");
    expect(changed).toBe(true);
    expect(rows).toHaveLength(1);
    expect(rows[0].item_key).toBe(pantryKey("Sichuan pepper"));
  });

  it("de-duplicates a migrated key that collides with an existing row", async () => {
    const client = freshClient();
    await client.from("shopping_dismissals").delete();
    await client.from("shopping_dismissals").insert([
      { id: "old", item_key: "carrot|g", created_at: "2027-01-01T00:00:00.000Z" },
      { id: "new", item_key: "carrot", created_at: "2027-01-02T00:00:00.000Z" },
    ]);

    migrateShoppingDismissalKeys(client.local.db);

    const rows = client.local.db.rows("shopping_dismissals");
    expect(rows).toHaveLength(1);
    expect(rows[0].item_key).toBe("carrot");
  });

  it("is idempotent — a second run changes nothing", async () => {
    const client = freshClient();
    await client.from("shopping_dismissals").delete();
    await client.from("shopping_dismissals").insert({ item_key: "carrot|g" });

    expect(migrateShoppingDismissalKeys(client.local.db)).toBe(true);
    expect(migrateShoppingDismissalKeys(client.local.db)).toBe(false);
    expect(client.local.db.rows("shopping_dismissals")).toHaveLength(1);
    expect(client.local.db.rows("shopping_dismissals")[0].item_key).toBe("carrot");
  });
});
