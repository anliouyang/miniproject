import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * TST-014 — policy test (DES-001 / the design's Component Diagram).
 *
 * The dependency arrow points one way: pages and components may import from
 * `lib`, but `lib` must never reach back. `lib` may import TYPES from `hooks`
 * (erased at build time, no runtime coupling) — anything else upward is a
 * violation. Static scan: no runtime, no DOM, cheap enough for every commit.
 *
 * Tightened after RVW-064: the first version missed dynamic `import()`, index
 * imports without a trailing slash, and the `hooks` edge that actually exists.
 */

const SRC = join(process.cwd(), "src");
const FORBIDDEN = ["pages", "components", "hooks"];

function filesUnder(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? filesUnder(full) : [full];
  });
}

/** `from "@/pages/x"`, `from "@/components"`, `import("@/hooks/y")` — not `import type`. */
function offendingImport(source: string): string | null {
  for (const line of source.split("\n")) {
    if (/\bimport\s+type\b/.test(line)) continue;
    const dynamic = line.match(/import\(\s*["']@?\/([a-z-]+)/);
    const stat = line.match(/from\s+["']@?\/([a-z-]+)/);
    const hit = dynamic?.[1] ?? stat?.[1];
    if (hit && FORBIDDEN.includes(hit)) return line.trim();
  }
  return null;
}

describe("architecture — one-way dependency", () => {
  it("TST-014 — src/lib never imports from pages, components or hooks (except types)", () => {
    const offenders: string[] = [];
    for (const file of filesUnder(join(SRC, "lib"))) {
      if (!/\.(ts|tsx)$/.test(file) || /\.test\.tsx?$/.test(file)) continue;
      const hit = offendingImport(readFileSync(file, "utf8"));
      if (hit) offenders.push(`${file.replace(SRC + "/", "src/")} :: ${hit}`);
    }
    expect(offenders, "lib must not depend on pages, components or hooks").toEqual([]);
  });
});