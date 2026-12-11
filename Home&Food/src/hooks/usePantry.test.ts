/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { createLocalClient } from "@/lib/local-db/client";
import { usePantry, usePantryMutations } from "@/hooks/usePantry";

/**
 * TST-052 and TST-053 — the pantry add/remove path (TASK-006; REQ-001).
 *
 * Integration, not unit: the pantry is driven through its real hook
 * (`usePantryMutations`) against the real local store, then read back through a
 * fresh client so "survives a reload" is the store on disk and not a mock. This
 * is the test the `Verified in:` label on REQ-001 rests on — before it existed
 * the requirement claimed a verification that no test performed (RVW-089).
 *
 * Identity is asserted on the persisted `name_en` (the pantry's unique index is
 * `lower(name_en)`, whose 23505 the add path deliberately swallows) — never on
 * the display text. Real store, no network, no random values.
 */

function renderPantry() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client }, children);
  return renderHook(
    () => ({ pantry: usePantry(), mutations: usePantryMutations() }),
    { wrapper },
  );
}

/** Add through the real mutation, as the shelf's add control does. */
async function addPantryItem(
  mutations: ReturnType<typeof usePantryMutations>,
  name: string,
): Promise<void> {
  await act(async () => {
    await mutations.add.mutateAsync({ name, category_id: null, lang: "en" });
  });
}

/** The rows the next session reads back from the store, by name. */
function persistedPantryNames(): string[] {
  return createLocalClient()
    .local.db.rows("pantry_items")
    .map((r) => String(r.name_en))
    .sort();
}

beforeEach(async () => {
  await db.from("pantry_items").delete();
});

afterEach(() => cleanup());

describe("the pantry add/remove path (TASK-006; REQ-001)", () => {
  it("TST-052 — a duplicate name keeps one row, case-insensitively (criteria 1–2)", async () => {
    const { result } = renderPantry();
    await waitFor(() => expect(result.current.pantry.isLoading).toBe(false));

    // Criterion 1 — a pantry of four; re-adding an existing name keeps four.
    for (const name of ["silken tofu", "white rice", "spring onions", "chili"]) {
      await addPantryItem(result.current.mutations, name);
    }
    await addPantryItem(result.current.mutations, "silken tofu");

    // Criterion 2 — "Silken Tofu" and "silken tofu" are one row: the unique
    // index on `lower(name_en)` is what the add path swallows.
    await addPantryItem(result.current.mutations, "Silken Tofu");

    expect(persistedPantryNames()).toEqual([
      "chili",
      "silken tofu",
      "spring onions",
      "white rice",
    ]);
    const silken = createLocalClient()
      .local.db.rows("pantry_items")
      .filter((r) => String(r.name_en).toLowerCase() === "silken tofu");
    expect(silken).toHaveLength(1);
    // The first spelling wins; the second add is a no-op, not a rewrite.
    expect(silken[0].name_en).toBe("silken tofu");
  });

  it("TST-053 — rows survive a reload and a removal persists (criteria 3–4)", async () => {
    const { result } = renderPantry();
    await waitFor(() => expect(result.current.pantry.isLoading).toBe(false));

    for (const name of ["silken tofu", "white rice", "spring onions"]) {
      await addPantryItem(result.current.mutations, name);
    }

    // Criterion 3 — a fresh client reads the same rows back from disk.
    expect(persistedPantryNames()).toEqual([
      "silken tofu",
      "spring onions",
      "white rice",
    ]);

    // Criterion 4 — removing white rice persists; the other rows remain.
    const rice = createLocalClient()
      .local.db.rows("pantry_items")
      .find((r) => r.name_en === "white rice");
    expect(rice).toBeTruthy();
    await act(async () => {
      await result.current.mutations.remove.mutateAsync(String(rice?.id));
    });

    expect(persistedPantryNames()).toEqual(["silken tofu", "spring onions"]);
  });
});
