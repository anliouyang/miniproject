/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { pantryKey } from "@/lib/ingredients";
import { addMissingToShoppingList } from "@/lib/shopping-list-action";
import { useShoppingMutations } from "@/hooks/useShoppingList";
import type { Recipe } from "@/types/recipe";

/**
 * RVW-090 — the manual write paths must carry the same canonical identity the
 * auto and add-missing paths do (DEC-009 / DES-005: "one identity governs the
 * table"). Before the fix `addManual` inserted a row with no `item_key` (a NULL
 * never collides under `checkUnique`) and `rename` mutated `name_en` without
 * re-deriving the key — so a manual "Sichuan pepper" row plus an add-missing
 * press produced the duplicate REQ-003 forbids.
 *
 * Driven through the real hooks and the real store, not a mock: the identity is
 * asserted on the persisted `item_key`, never on the displayed text.
 */

function renderMutations() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client }, children);
  return renderHook(() => useShoppingMutations(), { wrapper });
}

async function shoppingRows() {
  const { data, error } = await db.from("shopping_list_items").select("*");
  if (error) throw error;
  return data;
}

/** A minimal synthetic recipe carrying the given ingredient lines. */
function recipeWith(
  lines: { name_en: string; name_it?: string | null }[],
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
      name_zh: null,
    })),
  } as unknown as Recipe;
}

beforeEach(async () => {
  await db.from("shopping_list_items").delete();
});

afterEach(() => cleanup());

describe("useShoppingList — manual writes carry the canonical key (RVW-090)", () => {
  it("addManual writes item_key = pantryKey(name_en) (DEC-009)", async () => {
    const { result } = renderMutations();

    await result.current.addManual.mutateAsync({
      name: "Sichuan pepper",
      category_id: null,
      lang: "en",
    });

    const rows = await shoppingRows();
    expect(rows).toHaveLength(1);
    expect(rows[0].item_key).toBe(pantryKey("Sichuan pepper"));
  });

  it("rename re-derives item_key when the English name changes (DEC-009)", async () => {
    const { result } = renderMutations();
    const id = await result.current.addManual.mutateAsync({
      name: "Sichuan pepper",
      category_id: null,
      lang: "en",
    });

    await result.current.rename.mutateAsync({ id, name: "Carrot", lang: "en" });

    const rows = await shoppingRows();
    expect(rows.find((r) => r.id === id)?.item_key).toBe(pantryKey("Carrot"));
  });

  it("a manual row and an add-missing press fold onto one row (REQ-003)", async () => {
    const { result } = renderMutations();
    await result.current.addManual.mutateAsync({
      name: "Sichuan pepper",
      category_id: null,
      lang: "en",
    });

    await addMissingToShoppingList({
      recipe: recipeWith([{ name_en: "Sichuan pepper" }]),
      pantryKeys: new Set(),
      lang: "en",
    });

    const rows = await shoppingRows();
    // The manual row and the add-missing press must be the same line — before
    // the fix this was two rows (the manual one carried a NULL key).
    expect(rows).toHaveLength(1);
    expect(rows[0].item_key).toBe(pantryKey("Sichuan pepper"));
  });
});
