/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@/lib/i18n";
import { NavProvider } from "@/lib/nav";
import { DinnerTonight } from "@/components/planner/DinnerTonight";

/**
 * RVW-099 — loading, error and filtered-empty are distinct states.
 *
 * Before the fix the section derived `data = []` while loading and on error, so
 * it rendered "no recipe matches these filters — remove one" on first paint, on
 * a query failure and when the library is genuinely empty. The stores are
 * mocked here so each state can be driven deterministically.
 */

type QueryState = {
  data: unknown[];
  isLoading: boolean;
  isError: boolean;
};

const state = vi.hoisted(() => ({
  recipes: { data: [], isLoading: false, isError: false } as {
    data: unknown[];
    isLoading: boolean;
    isError: boolean;
  },
  pantry: { data: [], isLoading: false, isError: false } as {
    data: unknown[];
    isLoading: boolean;
    isError: boolean;
  },
  // The tag catalogue became a third ranking input in sprint 3 (RVW-155/221):
  // loaded and empty by default, so the section behaves as before unless a test
  // drives it.
  tags: { data: [], isLoading: false, isError: false } as {
    data: unknown[];
    isLoading: boolean;
    isError: boolean;
  },
}));

vi.mock("@/hooks/useRecipes", () => ({ useRecipes: () => state.recipes }));
vi.mock("@/hooks/usePantry", () => ({ usePantry: () => state.pantry }));
vi.mock("@/hooks/useTags", () => ({ useTags: () => state.tags }));

function setStates(recipes: QueryState, pantry: QueryState) {
  state.recipes = recipes;
  state.pantry = pantry;
}

function renderSection() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(
      QueryClientProvider,
      { client },
      createElement(NavProvider, null, children),
    );
  return render(createElement(DinnerTonight), { wrapper });
}

afterEach(() => cleanup());

describe("« Dinner tonight » — loading / error / empty (RVW-099)", () => {
  it("shows a loading placeholder, not the filtered-empty message", () => {
    setStates(
      { data: [], isLoading: true, isError: false },
      { data: [], isLoading: false, isError: false },
    );
    renderSection();

    expect(screen.getByTestId("dinner-loading")).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows an error line, not the filtered-empty message", () => {
    setStates(
      { data: [], isLoading: false, isError: true },
      { data: [], isLoading: false, isError: false },
    );
    renderSection();

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows the filtered-empty message only when loaded and the filter excludes everything", () => {
    setStates(
      { data: [], isLoading: false, isError: false },
      { data: [], isLoading: false, isError: false },
    );
    renderSection();

    expect(screen.getByRole("status")).toBeTruthy();
  });
});
