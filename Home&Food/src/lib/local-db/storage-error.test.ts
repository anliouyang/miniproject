/** @vitest-environment jsdom */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import { clearStorageError, getStorageError } from "@/lib/local-db/storage-error";

/**
 * TST-057 — a forced write failure sets a visible error state (TASK-014; REQ-104).
 *
 * Unit level: the store write is forced to throw and the app-shell error state
 * must be set — a `console.warn` alone is exactly the silent loss RVW-020 found.
 * The same state is what the shell banner renders (TST-058), so this pins the
 * signal the banner is built on.
 */

/** Make every `localStorage` write throw, as a full quota does. */
function failWrites() {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("quota exceeded", "QuotaExceededError");
  });
}

beforeEach(() => {
  clearStorageError();
});

afterEach(() => {
  vi.restoreAllMocks();
  clearStorageError();
});

describe("LocalDb.persist() — a failed write is visible (TASK-014; REQ-104)", () => {
  it("TST-057 — a forced write failure sets a visible error state (REQ-104)", async () => {
    expect(getStorageError()).toBeNull();

    failWrites();
    await db.from("pantry_items").insert({ name_en: "TASK-014 probe" });

    const error = getStorageError();
    expect(error).not.toBeNull();
    expect(error?.kind).toBe("write-failed");
  });

  it("a later save that succeeds clears the message", async () => {
    failWrites();
    await db.from("pantry_items").insert({ name_en: "TASK-014 clear probe" });
    expect(getStorageError()).not.toBeNull();

    vi.restoreAllMocks();
    await db.from("pantry_items").insert({ name_en: "TASK-014 clear probe two" });
    expect(getStorageError()).toBeNull();
  });
});
