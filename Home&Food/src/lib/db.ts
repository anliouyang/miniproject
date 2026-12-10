/**
 * The app's database.
 *
 * Everything lives in the browser: the rows are seeded from `backup/data/*.json`
 * and kept in localStorage from then on. There is no server, no API key and no
 * network call anywhere behind this module — see `local-db/` for the engine.
 */
import { createLocalClient } from "@/lib/local-db/client";
import type { LocalDatabase } from "@/lib/local-db/types";

const client = createLocalClient();

/**
 * `client` is written against plain rows; `LocalDatabase` is the same surface
 * expressed in terms of the schema, so callers get real column types.
 */
export const db = client as unknown as LocalDatabase;

function announce() {
  const rows = client.local.counts();
  const summary = Object.entries(client.local.seedCounts)
    .filter(([table]) => rows[table] > 0)
    .map(([table, seeded]) => `${table} ${rows[table]}/${seeded}`)
    .join(", ");

  console.info(
    "%c KitchenMate %c local data ",
    "background:#8b9b8f;color:#fff;border-radius:3px 0 0 3px;padding:2px 4px",
    "background:#333;color:#fff;border-radius:0 3px 3px 0;padding:2px 4px",
    `\n${summary}` +
      "\n\nEdits are saved in this browser only." +
      "\nkitchenmate.sync()  — add new recipes from the backup, keeping yours." +
      "\nkitchenmate.reset() — discard everything and reload the backup." +
      "\n\nKeep a copy: the database button in the top bar → Save a copy.",
  );
}

declare global {
  interface Window {
    kitchenmate: {
      reset(): void;
      sync(): void;
      rescue(): unknown;
      snapshot(): string;
      restore(text: string): Record<string, number>;
      counts(): Record<string, number>;
      db: typeof client.local.db;
    };
  }
}

window.kitchenmate = {
  reset: () => {
    client.local.reset();
    location.reload();
  },
  /**
   * Pull in anything added to `backup/data` since this browser's copy was
   * made — new recipes, categories, tags. Purely additive: your own recipes
   * and edits are never touched, and nothing is deleted.
   */
  sync: () => {
    const added = client.local.syncFromSeed();
    const summary = Object.entries(added)
      .map(([table, n]) => `${n} ${table}`)
      .join(", ");
    if (!summary) {
      console.info("[kitchenmate] already up to date — nothing to add.");
      return;
    }
    console.info(`[kitchenmate] added ${summary}. Reloading…`);
    location.reload();
  },
  /**
   * If a load ever failed, the store it could not read was set aside rather
   * than discarded. This hands it back so rows can be picked out of it.
   */
  rescue: client.local.rescue,
  /** The whole store as JSON — the same thing the "Save a copy" button writes. */
  snapshot: client.local.snapshot,
  /** Replace everything from such a document. Reload afterwards. */
  restore: client.local.restore,
  counts: client.local.counts,
  db: client.local.db,
};

announce();
