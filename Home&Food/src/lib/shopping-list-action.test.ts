/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { createLocalClient } from "@/lib/local-db/client";
import { pantryKey } from "@/lib/ingredients";
import { addMissingToShoppingList } from "@/lib/shopping-list-action";
import { recommendDinner } from "@/lib/recommendation";
import { useShoppingMutations } from "@/hooks/useShoppingList";
import type { Recipe } from "@/types/recipe";
import seedRecipes from "../../backup/data/recipes.json";
import seedLines from "../../backup/data/ingredient_lines.json";

/**
 * TST-049, TST-050, TST-051 — the add-missing action (TASK-004; REQ-003).
 *
 * Integration, not unit: the action is driven against the real local store and
 * the real recipe the card names (Mapo Tofu from `backup/data`), then the store
 * is read back through a fresh client so the reload case is the real thing and
 * not a mock. The identity is the canonical key (DES-005 / DEC-009), so a row
 * is counted by its persisted `item_key`, never by the language-specific text
 * it happens to display.
 *
 * Real data, no network, no clock, no random values.
 */

/** Mapo Tofu, the card's worked example (REQ-003 criterion 1). */
const MAPO_ID = "a4bf6877-c7e4-40f3-9bab-0af726562335";
/** The card's pantry — everything Mapo needs but Sichuan pepper. */
const CARD_PANTRY = [
  "silken tofu",
  "spring onions",
  "doubanjiang",
  "white rice",
  "onion",
];
/** The one ingredient the card's pantry leaves missing. */
const SICHUAN = pantryKey("Sichuan pepper");

function mapoTofu(): Recipe {
  const base = (seedRecipes as { id: string }[]).find((r) => r.id === MAPO_ID);
  if (!base) throw new Error("Mapo Tofu is missing from the backup");
  return {
    ...base,
    title_it: null,
    title_zh: null,
    steps_en: "",
    steps_it: null,
    steps_zh: null,
    created_at: "",
    updated_at: "",
    household_id: "h1",
    tags: [],
    photos: [],
    ingredient_lines: (seedLines as { recipe_id: string }[]).filter(
      (l) => l.recipe_id === MAPO_ID,
    ),
  } as unknown as Recipe;
}

/** A minimal synthetic recipe carrying the given ingredient lines. */
function recipeWith(
  lines: { name_en: string; name_it?: string | null; name_zh?: string | null }[],
): Recipe {
  return {
    id: "r-synth",
    title_en: "Synthetic",
    title_it: null,
    title_zh: null,
    steps_en: "",
    steps_it: null,
    steps_zh: null,
    created_at: "",
    updated_at: "",
    household_id: "h1",
    tags: [],
    photos: [],
    ingredient_lines: lines.map((l, i) => ({
      id: `l-${i}`,
      recipe_id: "r-synth",
      sort_order: i,
      quantity: null,
      unit: null,
      name_en: l.name_en,
      name_it: l.name_it ?? null,
      name_zh: l.name_zh ?? null,
    })),
  } as unknown as Recipe;
}

function pantryKeys(names: string[]): Set<string> {
  return new Set(names.map(pantryKey));
}

async function setPantry(names: string[]): Promise<void> {
  await db.from("pantry_items").delete();
  if (names.length) {
    await db.from("pantry_items").insert(names.map((name_en) => ({ name_en })));
  }
}

async function shoppingRows() {
  const { data, error } = await db.from("shopping_list_items").select("*");
  if (error) throw error;
  return data;
}

/** The rows a key owns — counted on the persisted identity, not the text. */
async function rowsFor(key: string) {
  return (await shoppingRows()).filter((r) => r.item_key === key);
}

function renderWithClient<T>(hook: () => T) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client }, children);
  return renderHook(hook, { wrapper });
}

afterEach(() => cleanup());

beforeEach(async () => {
  await setPantry(CARD_PANTRY);
  await db.from("shopping_list_items").delete();
});

describe("addMissingToShoppingList — REQ-003", () => {
  it("TST-049 — adding a recipe's missing ingredients creates exactly one row (criterion 1)", async () => {
    const result = await addMissingToShoppingList({
      recipe: mapoTofu(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
    });

    const rows = await rowsFor(SICHUAN);
    expect(rows).toHaveLength(1);
    expect(rows[0].name_en).toBe("Sichuan pepper");
    expect(result.keys).toEqual([SICHUAN]);
  });

  it("TST-050 — adding the same recipe again does not duplicate rows (criterion 2)", async () => {
    await addMissingToShoppingList({
      recipe: mapoTofu(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
    });
    const [before] = await rowsFor(SICHUAN);
    expect(before).toBeTruthy();

    await addMissingToShoppingList({
      recipe: mapoTofu(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
    });

    const after = await rowsFor(SICHUAN);
    expect(after).toHaveLength(1);
    expect(after[0].id).toBe(before.id);
  });

  it("TST-051 — a checked row survives a reload (criterion 3)", async () => {
    await addMissingToShoppingList({
      recipe: mapoTofu(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
    });
    const [row] = await rowsFor(SICHUAN);
    await db
      .from("shopping_list_items")
      .update({ checked: true })
      .eq("id", row.id);

    // A fresh client reads the store back from disk, as the next session does.
    const reloaded = createLocalClient();
    const persisted = reloaded.local.db
      .rows("shopping_list_items")
      .find((r) => r.item_key === SICHUAN);
    expect(persisted?.checked).toBe(true);
  });

  it("RVW-091 — two lines that render identically are two rows (identity is the key, not the text)", async () => {
    // "Cilantro" folds to the canonical key `coriander`; "Parsley" stays
    // `parsley`. In Italian both display as "Coriandolo", so mapping display
    // text back to a line would silently drop the second ingredient.
    const result = await addMissingToShoppingList({
      recipe: recipeWith([
        { name_en: "Cilantro", name_it: "Coriandolo" },
        { name_en: "Parsley", name_it: "Coriandolo" },
      ]),
      pantryKeys: new Set(),
      lang: "it",
    });

    expect(new Set(result.keys)).toEqual(
      new Set([pantryKey("Cilantro"), pantryKey("Parsley")]),
    );
    const rows = await shoppingRows();
    expect(rows).toHaveLength(2);
  });

  it("RVW-100 — a row ticked through the real toggle stays checked after re-adding (REQ-003 criterion 3)", async () => {
    await addMissingToShoppingList({
      recipe: mapoTofu(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
    });
    const [row] = await rowsFor(SICHUAN);
    expect(row.checked).toBe(false);

    // Tick through the app's own mutation, not a direct store update — this is
    // the write path the cook uses (RVW-100).
    const { result } = renderWithClient(() => useShoppingMutations());
    await result.current.toggle.mutateAsync(row);
    expect((await rowsFor(SICHUAN))[0].checked).toBe(true);

    // Re-pressing add-missing must merge onto the row without resetting the
    // tick: `checked` is never part of the upsert payload.
    await addMissingToShoppingList({
      recipe: mapoTofu(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
    });

    const after = await rowsFor(SICHUAN);
    expect(after).toHaveLength(1);
    expect(after[0].checked).toBe(true);
  });

  it("never touches the pantry or the ranking (REQ-002 criterion 9)", async () => {
    const pantryBefore = (await db.from("pantry_items").select("*")).data ?? [];
    const rankingBefore = recommendDinner({
      recipes: [mapoTofu()],
      selected: new Set(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
      tags: [],
    });

    await addMissingToShoppingList({
      recipe: mapoTofu(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
    });

    const pantryAfter = (await db.from("pantry_items").select("*")).data ?? [];
    expect(pantryAfter.map((p) => p.id).sort()).toEqual(
      pantryBefore.map((p) => p.id).sort(),
    );

    const rankingAfter = recommendDinner({
      recipes: [mapoTofu()],
      selected: new Set(),
      pantryKeys: pantryKeys(CARD_PANTRY),
      lang: "en",
      tags: [],
    });
    expect(rankingAfter.map((e) => e.recipe.id)).toEqual(
      rankingBefore.map((e) => e.recipe.id),
    );
    expect(rankingAfter[0].missingCount).toBe(rankingBefore[0].missingCount);
  });
});
