/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { createLocalClient } from "@/lib/local-db/client";

/**
 * TST-062 / TST-063 / TST-064 — the backup-restore boundary (TASK-013; REQ-007).
 *
 * TST-062 is the acceptance test for the sprint-3 fix: `restore()` checked a
 * backup's *shape* (JSON parses, sections are arrays) but not its *values*, so a
 * row carrying an object where a value belongs was accepted, written, and
 * white-screened the app — a state a reload did not clear (RVW-022). The fix
 * must refuse such a file and change nothing.
 *
 * Written acceptance-test-first (ATDD, DES-008): TST-062 fails before the fix.
 * TST-063 (the positive path) and TST-064 (`rescue()` on a storage failure) are
 * regression tests for behaviour that already holds.
 */

const client = () => createLocalClient();
type Client = ReturnType<typeof client>;

/**
 * The stored content, without the snapshot's volatile `savedAt` stamp — so
 * "nothing changed" can be asserted without depending on the clock.
 */
function content(c: Client) {
  const snap = JSON.parse(c.local.snapshot());
  delete snap.savedAt;
  return snap as unknown;
}

/** A real backup, with the first recipe row overwritten. */
function tampered(c: Client, patch: Record<string, unknown>): string {
  const snap = JSON.parse(c.local.snapshot());
  // Target `recipes` explicitly: the defect is a text column delivered as an
  // object, and the row must exercise a real column list (RVW-206).
  snap.tables.recipes[0] = { ...snap.tables.recipes[0], ...patch };
  return JSON.stringify(snap);
}

/** The plain-language rejection message, or "" if it did not throw. */
function rejection(c: Client, text: string): string {
  try {
    c.local.restore(text);
    return "";
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  }
}

describe("backup restore is validated (TASK-013; REQ-007)", () => {
  afterEach(() => vi.restoreAllMocks());

  it("TST-062 — refuses a row whose value is the wrong kind, and changes nothing (REQ-007 criterion 1)", () => {
    const c = client();
    const before = content(c);
    const bad = tampered(c, { title_en: { nested: true } });

    const message = rejection(c, bad);
    expect(message).not.toBe(""); // it must be refused

    // Plain language: no internal table name, no developer term such as "type".
    expect(message).toMatch(/can't be used/i);
    expect(message).not.toMatch(/type/i);
    expect(message).not.toMatch(/tables?[ _]/i);

    // Nothing changed — no white screen survives a reload.
    expect(content(c)).toEqual(before);
  });

  it("TST-062 — refuses a null row and an unreadable file, and changes nothing", () => {
    const c = client();
    const before = content(c);

    const snap = JSON.parse(c.local.snapshot());
    const table = Object.keys(snap.tables).find(
      (t) => (snap.tables[t] ?? []).length > 0,
    ) as string;
    snap.tables[table][0] = null;

    expect(rejection(c, JSON.stringify(snap))).toMatch(/can't be used/i);
    expect(rejection(c, "{ not json")).toMatch(/can't be used/i);
    expect(content(c)).toEqual(before);
  });

  it("TST-063 — a valid backup still restores (REQ-007 criterion 2)", async () => {
    const c = client();
    const before = c.local.counts();
    const good = c.local.snapshot();

    await c.from("pantry_items").insert({ name_en: "TST-063 probe" });
    expect(c.local.counts().pantry_items).toBe(before.pantry_items + 1);

    c.local.restore(good);
    expect(c.local.counts()).toEqual(before);
  });

  it("TST-064 — rescue() cannot throw when storage access fails (REQ-007 criterion 3)", () => {
    const c = client();
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("denied", "SecurityError");
    });
    expect(() => c.local.rescue()).not.toThrow();
    expect(c.local.rescue()).toBeNull();
  });

  it("TST-062 — refuses a value of the wrong *declared* kind (REQ-007 criterion 1; RVW-204)", () => {
    const c = client();
    const before = content(c);
    // `sort_order` is declared numeric, so a string there is a type error rather
    // than a nested value — this exercises the declared-type branch, which the
    // object and null cases reach only through the primitive rule.
    const snap = JSON.parse(c.local.snapshot());
    snap.tables.categories[0] = {
      ...snap.tables.categories[0],
      sort_order: "zero",
    };
    expect(rejection(c, JSON.stringify(snap))).toMatch(/can't be used/i);
    expect(content(c)).toEqual(before);
  });

  it("TST-062 — an unknown key is dropped, not a reason to refuse the file (RVW-228)", () => {
    const c = client();
    const snap = JSON.parse(c.local.snapshot());
    snap.tables.categories[0] = {
      ...snap.tables.categories[0],
      not_a_column: { harmless: true },
    };
    // `normalize` discards it, so a backup carrying one still restores.
    expect(() => c.local.restore(JSON.stringify(snap))).not.toThrow();
  });
});
