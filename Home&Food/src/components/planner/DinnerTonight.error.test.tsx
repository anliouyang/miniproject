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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "@/lib/i18n";
import { db } from "@/lib/db";
import { NavProvider } from "@/lib/nav";
import {
  clearStorageError,
  getStorageError,
} from "@/lib/local-db/storage-error";
import { DinnerTonight } from "@/components/planner/DinnerTonight";

/**
 * RVW-092 — the add-missing mutation must not fail silently (REQ-104).
 *
 * The action is mocked to reject, as a full or blocked local store would; the
 * card must route the failure to the app-shell error surface rather than let
 * React Query swallow it.
 */
vi.mock("@/lib/shopping-list-action", () => ({
  addMissingToShoppingList: vi.fn(() =>
    Promise.reject(new Error("store write failed")),
  ),
}));

const CARD_PANTRY = [
  "silken tofu",
  "spring onions",
  "doubanjiang",
  "white rice",
  "onion",
];

function renderSection() {
  const client = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false },
    },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(
      QueryClientProvider,
      { client },
      createElement(NavProvider, null, children),
    );
  return render(createElement(DinnerTonight), { wrapper });
}

beforeEach(async () => {
  clearStorageError();
  await db.from("pantry_items").delete();
  await db
    .from("pantry_items")
    .insert(CARD_PANTRY.map((name_en) => ({ name_en })));
  await db.from("shopping_list_items").delete();
});

afterEach(() => {
  cleanup();
  clearStorageError();
});

describe("« Dinner tonight » — a failed add-missing is visible (RVW-092)", () => {
  it("routes a failed write to the app-shell error surface (REQ-104)", async () => {
    renderSection();
    await waitFor(() =>
      expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0),
    );

    const mapo = screen.getByText("Mapo Tofu").closest("li") as HTMLElement;
    fireEvent.click(within(mapo).getByRole("button"));

    await waitFor(() =>
      expect(getStorageError()?.kind).toBe("write-failed"),
    );
  });
});
