import { describe, expect, it } from "vitest";
import {
  canonicalUnit,
  toBaseMeasure,
  formatMeasure,
  guessCategoryId,
  FALLBACK_CATEGORY_NAME,
} from "./ingredients";
import categories from "../../backup/data/categories.json";

/**
 * TST-067…TST-070 — the ingredient measures and the category guess
 * (TASK-018; REQ-101).
 *
 * `ingredients.ts` is ~430 lines of shipped logic that every missing-count and
 * every shopping row rests on, and until this sprint it had no tests beyond
 * `pantryKey` (the gap the test strategy names). Table-driven, as the strategy
 * requires.
 *
 * The category fixtures are the app's **real** seed categories, so a rule whose
 * category was renamed in the data fails here rather than silently falling back.
 */

const SEED_CATEGORIES = (categories as { id: string; name: string }[]).map(
  (c) => ({ id: c.id, name: c.name }),
);
const idOf = (name: string) =>
  SEED_CATEGORIES.find((c) => c.name === name)?.id ?? null;

describe("TST-067 — canonicalUnit maps a written unit to one token (REQ-101)", () => {
  const cases: [string | null | undefined, string | null][] = [
    ["g", "g"],
    ["GRAMS", "g"],
    ["  Grammi ", "g"],
    ["克", "g"],
    ["kg", "kg"],
    ["chilo", "kg"],
    ["ml", "ml"],
    ["TBSP", "tbsp"],
    ["汤匙", "tbsp"],
    ["cloves", "clove"],
    ["fette", "slice"],
    ["tin", "can"],
    [null, null],
    ["", null],
    // Count words carry no unit at all — a bare "2" and "2 pieces" are one row.
    ["pieces", null],
    ["large", null],
    ["个", null],
    // An unknown unit is kept as written rather than guessed at.
    ["splash", "splash"],
  ];

  it.each(cases)("canonicalUnit(%j) → %j", (input, expected) => {
    expect(canonicalUnit(input)).toBe(expected);
  });
});

describe("TST-068 — toBaseMeasure folds a scaled unit onto its base (REQ-101)", () => {
  const cases: [number | null, string | null, { quantity: number | null; unit: string | null }][] = [
    [1, "kg", { quantity: 1000, unit: "g" }],
    [2, "chilo", { quantity: 2000, unit: "g" }],
    [1, "l", { quantity: 1000, unit: "ml" }],
    [500, "g", { quantity: 500, unit: "g" }],
    [3, "cloves", { quantity: 3, unit: "clove" }],
    // A count unit has no base measure — the quantity is untouched.
    [2, "pieces", { quantity: 2, unit: null }],
    // A missing quantity stays missing rather than becoming 0.
    [null, "kg", { quantity: null, unit: "g" }],
  ];

  it.each(cases)("toBaseMeasure(%j, %j)", (qty, unit, expected) => {
    expect(toBaseMeasure(qty, unit)).toEqual(expected);
  });

  it("makes 1 kg and 500 g summable — the reason the fold exists", () => {
    const a = toBaseMeasure(1, "kg");
    const b = toBaseMeasure(500, "g");
    expect(a.unit).toBe(b.unit);
    expect((a.quantity ?? 0) + (b.quantity ?? 0)).toBe(1500);
  });
});

describe("TST-069 — formatMeasure renders a base amount readably (REQ-101)", () => {
  const cases: [number | null, string | null, string][] = [
    [1500, "g", "1.5 kg"],
    [2000, "ml", "2 l"],
    [500, "g", "500 g"],
    [0.5, "kg", "0.5 kg"], // already scaled — left alone
    [3, "clove", "3 clove"],
    [1, null, "1"],
    [null, "g", "g"],
    [null, null, ""],
    [1000, "g", "1 kg"],
  ];

  it.each(cases)("formatMeasure(%j, %j) → %j", (qty, unit, expected) => {
    expect(formatMeasure(qty, unit)).toBe(expected);
  });
});

describe("TST-070 — guessCategoryId classifies an ingredient name (REQ-101)", () => {
  it("matches a keyword case- and plural-insensitively, against the real catalogue", () => {
    expect(guessCategoryId("Carrots", SEED_CATEGORIES)).toBe(idOf("Veggie & Fruit"));
    expect(guessCategoryId("  spring onions ", SEED_CATEGORIES)).toBe(
      idOf("Veggie & Fruit"),
    );
  });

  it("falls back to the shelf when nothing matches", () => {
    expect(guessCategoryId("Unobtainium shards", SEED_CATEGORIES)).toBe(
      idOf(FALLBACK_CATEGORY_NAME),
    );
  });

  it("returns null only when the household has no categories at all", () => {
    expect(guessCategoryId("Carrots", [])).toBeNull();
  });

  it("skips a rule whose category no longer exists, instead of throwing", () => {
    const only = SEED_CATEGORIES.filter((c) => c.name === FALLBACK_CATEGORY_NAME);
    expect(guessCategoryId("Carrots", only)).toBe(idOf(FALLBACK_CATEGORY_NAME));
  });
});
