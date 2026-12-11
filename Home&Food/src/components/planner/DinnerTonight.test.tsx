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
import { NavProvider } from "@/lib/nav";
import { DinnerTonight } from "@/components/planner/DinnerTonight";
import seedTags from "../../../backup/data/tags.json";
import seedRecipeTags from "../../../backup/data/recipe_tags.json";
import seedRecipes from "../../../backup/data/recipes.json";

/**
 * TST-045…TST-048 — the « Dinner tonight » section (TASK-003; REQ-002
 * criteria 1–4, 7). This is the card's required integration test: it drives the
 * real store, the real recipe library and the shared `FilterBar`, so a green
 * unit test on the pure engine cannot stand in for it (sprint 1 shipped a green
 * suite and no visible feature).
 *
 * Real data, real rankings: the recipes come from `backup/data/*.json` — the
 * same rows the app seeds from — and the pantry is the card's fixture
 * (silken tofu, spring onions, doubanjiang, white rice, onion), set per test.
 * No network, no clock, no random values.
 */

/** The card's pantry fixture (REQ-002). Rebuilt per test, never shared mutable. */
const CARD_PANTRY = [
  "silken tofu",
  "spring onions",
  "doubanjiang",
  "white rice",
  "onion",
];

async function setPantry(names: string[]): Promise<void> {
  await db.from("pantry_items").delete();
  if (names.length) {
    await db.from("pantry_items").insert(names.map((name_en) => ({ name_en })));
  }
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

/** The recipe names as rendered, in DOM order. */
function renderedNames(): string[] {
  return screen
    .getAllByRole("listitem")
    .map((li) => li.querySelector("[data-recipe-name]")?.textContent?.trim() ?? "");
}

/**
 * The recipes carrying both named tags, computed from the shipped seed data —
 * the expected Vegetarian ∩ Quick set for the set-equality assertion (RVW-094).
 */
function titlesWithBothTags(a: string, b: string): string[] {
  const tags = seedTags as { id: string; label_en: string }[];
  const links = seedRecipeTags as { recipe_id: string; tag_id: string }[];
  const idFor = (label: string) => {
    const tag = tags.find((t) => t.label_en === label);
    if (!tag) throw new Error(`missing tag ${label}`);
    return tag.id;
  };
  const withA = new Set(
    links.filter((l) => l.tag_id === idFor(a)).map((l) => l.recipe_id),
  );
  const withB = new Set(
    links.filter((l) => l.tag_id === idFor(b)).map((l) => l.recipe_id),
  );
  const titleById = new Map(
    (seedRecipes as { id: string; title_en: string }[]).map((r) => [
      r.id,
      r.title_en,
    ]),
  );
  return [...withA]
    .filter((id) => withB.has(id))
    .map((id) => titleById.get(id) ?? id)
    .sort();
}

beforeEach(async () => {
  await setPantry(CARD_PANTRY);
  await db.from("shopping_list_items").delete();
});

afterEach(() => cleanup());

describe("« Dinner tonight » — the Planner recommendation (TASK-003)", () => {
  it("TST-045 — renders the card's ranking: 10 shown, Mapo tofu (1) before ratatouille (3) (REQ-002 criterion 1)", async () => {
    renderSection();

    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(10));

    const names = renderedNames();
    expect(names).toContain("Mapo Tofu");
    expect(names).toContain("Rustic Ratatouille");
    expect(names.indexOf("Mapo Tofu")).toBeLessThan(names.indexOf("Rustic Ratatouille"));
  });

  it("TST-046 — a filter change narrows the list; an impossible combination shows the empty state (REQ-002 criterion 2)", async () => {
    renderSection();
    await waitFor(() => expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0));

    // Set equality, not positive examples (RVW-094): every rendered recipe
    // carries both selected tags, and nothing carrying both is omitted. A list
    // with a wrong extra recipe, or a missing one, now fails.
    const expected = titlesWithBothTags("Vegetarian", "Quick");
    fireEvent.click(screen.getByRole("button", { name: "Vegetarian" }));
    fireEvent.click(screen.getByRole("button", { name: "Quick" }));
    await waitFor(() => {
      expect([...renderedNames()].sort()).toEqual(expected);
    });

    fireEvent.click(screen.getByRole("button", { name: "Chinese" }));
    await waitFor(() => {
      expect(screen.queryAllByRole("listitem")).toHaveLength(0);
      expect(screen.getByRole("status")).toBeTruthy();
    });
  });

  it("TST-047 — a zero-missing recipe shows « can cook now » (REQ-002 criterion 3)", async () => {
    await setPantry([...CARD_PANTRY, "Sichuan pepper"]);
    renderSection();

    await waitFor(() => {
      const mapo = screen.getByText("Mapo Tofu").closest("li");
      expect(mapo).toBeTruthy();
      expect(within(mapo as HTMLElement).getByText(/can cook now/i)).toBeTruthy();
    });
  });

  it("TST-048 — caps at 10 when more match, shows all when fewer (REQ-002 criterion 4)", async () => {
    renderSection();
    // 53 recipes match no filter → capped at 10.
    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(10));

    // Exactly 7 recipes carry the Vegan tag → all 7 shown, no cap.
    fireEvent.click(screen.getByRole("button", { name: "Vegan" }));
    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(7));
  });

  it("the ranking never reads the shopping list (REQ-002 criterion 7)", async () => {
    // Sichuan pepper on the shopping list, but not in the pantry: the ranking
    // must be identical to what it is with an empty list.
    await db
      .from("shopping_list_items")
      .insert({ source: "manual", name_en: "Sichuan pepper", checked: false });

    renderSection();
    await waitFor(() => expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0));
    const withShoppingList = renderedNames();

    cleanup();
    await db.from("shopping_list_items").delete();
    renderSection();
    await waitFor(() => expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0));

    expect(renderedNames()).toEqual(withShoppingList);
  });
});
