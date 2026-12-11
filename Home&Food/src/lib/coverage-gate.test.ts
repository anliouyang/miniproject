import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import config from "../../vitest.config";

/**
 * TST-071 — the coverage gate is real and its scope is honest (TASK-018; REQ-101).
 *
 * Policy level. Instead of scanning the config as text — which a comment or a
 * renamed key defeats (RVW-224) — this reads the **resolved config object** and
 * pins three things that together stop the gate from becoming a green number
 * over an untested tree:
 *
 *  1. the include glob is the whole logic tree, not a helpful subset;
 *  2. the threshold is at least the declared 80%;
 *  3. the exclude list is exactly the set justified in `test-strategy.md` — so
 *     adding an exclude is a deliberate edit here too, not a silent widening
 *     (RVW-142).
 *
 * TST-073 (no shipped advisory) has no runnable form: the audit needs the
 * network, which the strategy's Test Data rule forbids in a test. It is run in
 * CI (TST-072 asserts the step) and recorded in TCP-010.
 */

/** The excludes justified in `test-strategy.md` — mirrored here on purpose. */
const JUSTIFIED_EXCLUDES = [
  "src/lib/local-db/types.ts",
  "src/lib/supabase.ts",
  "src/lib/db.ts",
  "src/lib/i18n.ts",
  "src/lib/storage.ts",
  "src/lib/clipboard.ts",
  "src/lib/translate.ts",
  "src/lib/shopping-export.ts",
  "src/lib/local-db/seed.ts",
];

const coverage = config.test?.coverage ?? {};
const pkg = JSON.parse(
  readFileSync(fileURLToPath(new URL("../../package.json", import.meta.url)), "utf8"),
) as { scripts: Record<string, string> };

describe("TST-071 — the coverage gate is honest (TASK-018; REQ-101)", () => {
  it("measures the whole logic tree, not a subset", () => {
    expect(coverage.include).toContain("src/lib/**/*.ts");
  });

  it("enforces the declared threshold", () => {
    expect(coverage.thresholds?.lines).toBeGreaterThanOrEqual(80);
  });

  it("excludes exactly the modules justified in the test strategy", () => {
    // An exact set, not a superset: a new exclude fails here until it is
    // justified in test-strategy.md and added to this list.
    expect([...(coverage.exclude ?? [])].sort()).toEqual(
      [...JUSTIFIED_EXCLUDES].sort(),
    );
  });

  it("is runnable as its own command, and wired into the delivered checks", () => {
    expect(pkg.scripts["test:coverage"]).toBeDefined();
    expect(pkg.scripts["test:coverage"]).toContain("--coverage");
    const ci = readFileSync(
      fileURLToPath(new URL("../../../.github/workflows/ci.yml", import.meta.url)),
      "utf8",
    );
    expect(ci).toContain("npm run test:coverage");
  });
});
