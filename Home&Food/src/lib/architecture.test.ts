import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * TST-014 — policy test (DES-001 / the design's Component Diagram).
 *
 * The dependency arrow points one way: pages and components may import from
 * `lib`, but `lib` must never reach back. This is a static scan — no runtime,
 * no DOM — so it is cheap enough to run on every commit.
 */

const SRC = join(process.cwd(), "src");

function filesUnder(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? filesUnder(full) : [full];
  });
}

describe("architecture — one-way dependency", () => {
  it("TST-014 — src/lib never imports from pages or components", () => {
    const offenders: string[] = [];
    for (const file of filesUnder(join(SRC, "lib"))) {
      if (!/\.(ts|tsx)$/.test(file) || /\.test\.ts$/.test(file)) continue;
      const source = readFileSync(file, "utf8");
      if (/from\s+["']@?\/(pages|components)\//.test(source) || /from\s+["'][^"']*\/pages\//.test(source)) {
        offenders.push(file.replace(SRC + "/", "src/"));
      }
    }
    expect(offenders, "lib must not depend on pages or components").toEqual([]);
  });
});