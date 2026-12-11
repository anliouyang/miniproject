/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import "@/lib/i18n";
import { NavProvider } from "@/lib/nav";
import { RecipesPage } from "@/pages/RecipesPage";
import seedRecipes from "../../backup/data/recipes.json";

/**
 * TST-056 — the recipes screen still lists the library (TASK-006; REQ-005
 * criterion 3).
 *
 * The recommendation work moved `filterRecipes` out of `RecipesPage` — the exact
 * surface REQ-005 protects. This renders the real screen over the real store
 * with no filter selected and asserts it lists every recipe the library holds,
 * so a refactor that dropped or duplicated rows would fail here (RVW-093).
 *
 * Real data, no network, no clock, no random values.
 */

function renderRecipes() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(
      QueryClientProvider,
      { client },
      createElement(NavProvider, null, children),
    );
  return render(createElement(RecipesPage), { wrapper });
}

afterEach(() => cleanup());

describe("recipes screen — no filter (TASK-006; REQ-005 criterion 3)", () => {
  it("TST-056 — the screen lists every recipe in the library", async () => {
    renderRecipes();

    // Every card carries its "View recipe" action; one per recipe, no cap.
    await waitFor(() =>
      expect(
        screen.getAllByRole("button", { name: "View recipe" }),
      ).toHaveLength(seedRecipes.length),
    );

    // A named recipe is present too, not merely the right count.
    expect(screen.getAllByText("Mapo Tofu").length).toBeGreaterThan(0);
  });

  it("TST-056 — a filter that matches nothing lists none, with the explicit empty state (REQ-005 criterion 3, extended in sprint 3; RVW-200)", async () => {
    const { container } = renderRecipes();
    await waitFor(() =>
      expect(
        screen.getAllByRole("button", { name: "View recipe" }),
      ).toHaveLength(seedRecipes.length),
    );

    // Nothing matches this — the screen must list none, not the whole library.
    fireEvent.change(screen.getAllByRole("textbox")[0], {
      target: { value: "zzzz no such recipe zzzz" },
    });

    await waitFor(() =>
      // `queryAllByRole`, not `getAllByRole`: the latter throws on zero, which is
      // exactly the result this asserts.
      expect(screen.queryAllByRole("button", { name: "View recipe" })).toHaveLength(0),
    );
    // …and the empty state is a live region, so a screen reader is told (RVW-136/186).
    expect(container.querySelector('[role="status"]')).not.toBeNull();
  });
});
