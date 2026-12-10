import { describe, expect, it } from "vitest";
import { pantryKey } from "./ingredients";

/**
 * TST-001 (partial — the matching half) — REQ-002 criterion 5.
 *
 * The recommendation decides availability by comparing canonical keys, so a
 * pantry holding "spring onions" must satisfy a recipe asking for "scallions".
 * This is the behaviour the whole recommendation rests on; if it regresses,
 * every missing count is wrong.
 */
describe("pantryKey — canonical ingredient identity", () => {
  it("TST-001 — folds the scallions / spring onions synonym pair to one key", () => {
    expect(pantryKey("scallions")).toBe(pantryKey("spring onions"));
  });

  it("TST-001 — is case-insensitive", () => {
    expect(pantryKey("Silken Tofu")).toBe(pantryKey("silken tofu"));
  });

  it("TST-001 — folds simple English plurals", () => {
    expect(pantryKey("onions")).toBe(pantryKey("onion"));
  });

  it("TST-001 — keeps genuinely different ingredients apart", () => {
    expect(pantryKey("silken tofu")).not.toBe(pantryKey("firm tofu"));
  });
});