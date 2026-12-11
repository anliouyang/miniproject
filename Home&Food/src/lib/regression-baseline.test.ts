/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { addDays, formatISO } from "@/lib/date";
import { createLocalClient } from "@/lib/local-db/client";
import { regenerateShoppingList } from "@/lib/shopping-list";
import { usePlanner } from "@/hooks/usePlanner";
import { useShoppingList } from "@/hooks/useShoppingList";

/**
 * TST-054 and TST-055 — the regression baseline for the planner and the
 * shopping list (TASK-006; REQ-005 criteria 1–2; REQ-001 reload).
 *
 * The upcoming recommendation work moves a function the recipes screen depends
 * on and writes through the same local store the planner and the shopping list
 * use. These tests pin what those two screens already do — a planned week comes
 * back whole, and the shopping list keeps its rows and their ticked state — so
 * the refactor cannot quietly change it.
 *
 * This is `artefact_type: test`, so `testing.strategy: auto` resolves to
 * **test-after**: it asserts the behaviour the current code already has and is
 * written to be green BEFORE the refactor, not to request a change.
 *
 * Real store, real hooks, no network, no clock and no random values: the
 * fixtures are a synthetic week and a handful of rows with fixed ids, driven
 * through the app's own reads (`usePlanner`, `useShoppingList`) and its shared
 * regeneration (`regenerateShoppingList`).
 */

// --- a synthetic week, far from the seeded 2026-07/08 slots -----------------

const WEEK_START = new Date(2027, 0, 4); // local Mon 4 Jan 2027
const WEEK_DATES = [
  "2027-01-04",
  "2027-01-05",
  "2027-01-06",
  "2027-01-07",
  "2027-01-08",
  "2027-01-09",
  "2027-01-10",
];

// The shopping-list case needs a meal "still ahead" so regeneration keeps its
// auto row. A fixed far-future date (2099) was a latent time dependency whose
// failure mode was silent (RVW-101); thirty days from the run's own clock is
// always future without pinning the test to a calendar date.
const FUTURE_DATE = formatISO(addDays(new Date(), 30));

function renderWithClient<T>(hook: () => T) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client }, children);
  return renderHook(hook, { wrapper });
}

// Each case owns its planner and shopping state, so the relative date above can
// never collide with a previous case's `(date, meal_type)` slot (RVW-101).
beforeEach(async () => {
  await db.from("plan_slots").delete();
  await db.from("shopping_list_items").delete();
});

afterEach(() => cleanup());

describe("regression baseline — planner and shopping list (TASK-006)", () => {
  it("TST-054 — the planner keeps a week of slots and the recipes in them (REQ-005)", async () => {
    // Seven dinners across one week, plus one slot the day after it ends.
    await db.from("plan_slots").insert(
      WEEK_DATES.map((date, i) => ({
        id: `slot-${i}`,
        date,
        meal_type: "dinner",
        cook_home: true,
        eat_out: false,
        takeaway: false,
        cooked_at: null,
      })),
    );
    await db.from("plan_slots").insert({
      id: "slot-outside",
      date: "2027-01-11",
      meal_type: "dinner",
      cook_home: true,
    });
    await db.from("plan_slot_recipes").insert([
      { id: "psr-0", slot_id: "slot-0", recipe_id: "recipe-a", sort_order: 0, servings: 2 },
      // Deliberately inserted out of order: the read must sort by sort_order.
      { id: "psr-2-b", slot_id: "slot-2", recipe_id: "recipe-b", sort_order: 1, servings: 1 },
      { id: "psr-2-a", slot_id: "slot-2", recipe_id: "recipe-a", sort_order: 0, servings: 3 },
      { id: "psr-outside", slot_id: "slot-outside", recipe_id: "recipe-a", sort_order: 0, servings: 1 },
    ]);

    const { result } = renderWithClient(() => usePlanner(WEEK_START));
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeNull();

    const slots = result.current.data ?? [];
    // Exactly the week's slots come back, one per day.
    expect(slots.map((s) => s.id).sort()).toEqual([
      "slot-0", "slot-1", "slot-2", "slot-3", "slot-4", "slot-5", "slot-6",
    ]);
    expect(slots.map((s) => s.date).sort()).toEqual([...WEEK_DATES].sort());
    // The week boundary holds: the next day's slot is not dragged in.
    expect(slots.some((s) => s.id === "slot-outside")).toBe(false);
    // Each slot keeps the recipes planned in it, ordered by sort_order.
    const byId = new Map(slots.map((s) => [s.id, s]));
    expect(byId.get("slot-0")?.recipes).toEqual([
      { recipeId: "recipe-a", servings: 2 },
    ]);
    expect(byId.get("slot-2")?.recipes).toEqual([
      { recipeId: "recipe-a", servings: 3 },
      { recipeId: "recipe-b", servings: 1 },
    ]);
  });

  it("TST-055 — the shopping list keeps its rows and their checked state (REQ-005, REQ-001)", async () => {
    // A meal regeneration still wants, so the `auto` row stays a live line.
    // The name is deliberately synthetic so no seeded pantry item excludes it.
    await db.from("recipes").insert({
      id: "recipe-reg",
      title_en: "Regression Stew",
      steps_en: "Simmer.",
    });
    await db.from("ingredient_lines").insert({
      id: "line-reg",
      recipe_id: "recipe-reg",
      name_en: "regression baseline beans",
      sort_order: 0,
    });
    await db.from("plan_slots").insert({
      id: "slot-reg",
      date: FUTURE_DATE,
      meal_type: "dinner",
      cook_home: true,
      cooked_at: null,
    });
    await db.from("plan_slot_recipes").insert({
      id: "psr-reg",
      slot_id: "slot-reg",
      recipe_id: "recipe-reg",
      sort_order: 0,
      servings: 1,
    });
    await db.from("shopping_list_items").insert([
      { id: "rbase-auto", source: "auto", name_en: "regression baseline beans", checked: false, created_at: "2027-01-01T00:00:01.000Z" },
      { id: "rbase-checked", source: "manual", name_en: "regression baseline bread", checked: true, created_at: "2027-01-01T00:00:02.000Z" },
      { id: "rbase-open", source: "manual", name_en: "regression baseline oil", checked: false, created_at: "2027-01-01T00:00:03.000Z" },
    ]);

    // The shared regeneration the recommendation work writes through must not
    // drop the rows, nor clear the ticked one.
    await regenerateShoppingList();

    const { result } = renderWithClient(() => useShoppingList());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeNull();

    const mine = new Map(
      (result.current.data ?? [])
        .filter((i) => i.id.startsWith("rbase-"))
        .map((i) => [i.id, i]),
    );
    expect([...mine.keys()].sort()).toEqual([
      "rbase-auto", "rbase-checked", "rbase-open",
    ]);
    expect(mine.get("rbase-auto")?.checked).toBe(false);
    expect(mine.get("rbase-checked")?.checked).toBe(true);
    expect(mine.get("rbase-open")?.checked).toBe(false);

    // The same rows and check states are there after a reload — the store on
    // disk, read fresh, is what the next session sees.
    const reloaded = createLocalClient();
    const after = new Map(
      reloaded.local.db
        .rows("shopping_list_items")
        .filter((r) => String(r.id).startsWith("rbase-"))
        .map((r) => [String(r.id), Boolean(r.checked)]),
    );
    expect(after.size).toBe(3);
    expect(after.get("rbase-auto")).toBe(false);
    expect(after.get("rbase-checked")).toBe(true);
    expect(after.get("rbase-open")).toBe(false);
  });
});
