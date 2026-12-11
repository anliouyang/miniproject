/** @vitest-environment jsdom */
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "@/lib/i18n";
import { db } from "@/lib/db";
import { clearStorageError } from "@/lib/local-db/storage-error";
import App from "@/App";

/**
 * TST-058 — the failure message renders in the app shell (TASK-014; REQ-104).
 *
 * Integration: the real shell is rendered over the real store; a write is forced
 * to fail and the cook must see a persistent message in the same interaction —
 * while the edit stays on screen and the rest of the app keeps working. This is
 * the card's proof that the failure is not console-only (RVW-020).
 */

function renderApp() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client }, children);
  return render(createElement(App), { wrapper });
}

beforeEach(() => {
  clearStorageError();
});

afterEach(() => {
  vi.restoreAllMocks();
  clearStorageError();
  cleanup();
});

describe("the app-shell storage-error banner (TASK-014; REQ-104)", () => {
  it("TST-058 — a failed save shows a persistent message and keeps the app usable (REQ-104)", async () => {
    renderApp();
    // Nothing on screen while saves are working.
    expect(screen.queryByRole("alert")).toBeNull();

    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("quota exceeded", "QuotaExceededError");
    });

    await db.from("pantry_items").insert({ name_en: "TASK-014 banner probe" });

    // The message is visible in the shell, not only in the console.
    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
    expect(screen.getByRole("alert").textContent).toMatch(/could not be saved/i);

    // The edit is not discarded from this session …
    const { data } = await db
      .from("pantry_items")
      .select("*")
      .eq("name_en", "TASK-014 banner probe");
    expect(data).toHaveLength(1);

    // … and the rest of the app is still there.
    expect(screen.getByText("KitchenMate")).toBeTruthy();
  });
});
