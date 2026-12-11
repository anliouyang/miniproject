/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import "@/lib/i18n";
import { db } from "@/lib/db";
import { pantryKey } from "@/lib/ingredients";
import { NavProvider } from "@/lib/nav";
import { DinnerTonight } from "@/components/planner/DinnerTonight";

/**
 * TST-049 at the screen: the « Dinner tonight » row's action is actually wired
 * to `addMissingToShoppingList` (TASK-004; REQ-003). The store-level proof lives
 * in `shopping-list-action.test.ts`; this one only checks that pressing the
 * button in the card reaches it.
 */

const CARD_PANTRY = [
  "silken tofu",
  "spring onions",
  "doubanjiang",
  "white rice",
  "onion",
];
const SICHUAN = pantryKey("Sichuan pepper");

async function setPantry(names: string[]): Promise<void> {
  await db.from("pantry_items").delete();
  if (names.length) {
    await db.from("pantry_items").insert(names.map((name_en) => ({ name_en })));
  }
}

beforeEach(async () => {
  await setPantry(CARD_PANTRY);
  await db.from("shopping_list_items").delete();
});

afterEach(() => cleanup());

describe("« Dinner tonight » — the add-missing action (TASK-004; REQ-003)", () => {
  it("TST-049 — the row action writes the missing ingredient to the shopping list", async () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });
    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(
        QueryClientProvider,
        { client },
        createElement(NavProvider, null, children),
      );
    render(createElement(DinnerTonight), { wrapper });

    await waitFor(() =>
      expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0),
    );
    const mapo = screen.getByText("Mapo Tofu").closest("li") as HTMLElement;
    fireEvent.click(within(mapo).getByRole("button"));

    await waitFor(async () => {
      const { data } = await db.from("shopping_list_items").select("*");
      expect((data ?? []).filter((r) => r.item_key === SICHUAN)).toHaveLength(1);
    });
  });

  it("RVW-098 — a successful press is acknowledged inline, with a path to the list", async () => {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });
    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(
        QueryClientProvider,
        { client },
        createElement(NavProvider, null, children),
      );
    render(createElement(DinnerTonight), { wrapper });

    await waitFor(() =>
      expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0),
    );
    const mapo = screen.getByText("Mapo Tofu").closest("li") as HTMLElement;
    fireEvent.click(within(mapo).getByRole("button"));

    await waitFor(() => {
      const row = screen.getByText("Mapo Tofu").closest("li") as HTMLElement;
      expect(within(row).getByText("Added")).toBeTruthy();
      expect(
        within(row).getByRole("button", { name: "View list" }),
      ).toBeTruthy();
    });
  });
});
