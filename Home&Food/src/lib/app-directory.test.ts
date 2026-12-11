import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * TST-060 — policy test (REQ-102 / TASK-019, enforces DEC-007 / GAP-11).
 *
 * The app lives in `Home&Food/`, not the repository root. The four pre-merge
 * checks and the dependency audit only resolve when they run from a directory
 * that holds the manifest — run from the root, `npm` finds nothing and the
 * audit silently no-ops. This static scan reads the project config by relative
 * path and fails, naming the offending line, if the checks are pointed
 * anywhere but the app directory.
 */

// .../Home&Food/src/lib/app-directory.test.ts -> <repo root>/.gse/config.yaml
const CONFIG_URL = new URL("../../../.gse/config.yaml", import.meta.url);
const APP_DIR = "Home&Food";

/** Value of the first top-level `key:` line, comment-stripped and unquoted. */
function configValue(config: string, key: string): string | null {
  const line = config
    .split("\n")
    .find((l) => new RegExp(`^\\s*${key}:\\s`).test(l));
  if (!line) return null;
  let value = line.slice(line.indexOf(`${key}:`) + key.length + 1).trim();
  const comment = value.indexOf(" #"); // trailing YAML comment
  if (comment !== -1) value = value.slice(0, comment).trim();
  const quoted = value.match(/^"(.*)"$/s);
  return quoted ? quoted[1] : value;
}

const config = readFileSync(fileURLToPath(CONFIG_URL), "utf8");

describe("app directory — the checks run where the manifest is", () => {
  it("TST-060 — git.pre_merge_check runs the four checks from the app directory", () => {
    const preMerge = configValue(config, "pre_merge_check");
    expect(preMerge, "git.pre_merge_check must be defined").toBeTruthy();
    expect(
      preMerge,
      "the four checks must run from the app directory, not the repo root",
    ).toContain(APP_DIR);
    for (const check of ["typecheck", "test", "lint", "build"]) {
      expect(preMerge, `pre_merge_check is missing the '${check}' check`).toContain(check);
    }
  });

  it("TST-060 — project.app_dir records the app directory for the dependency audit", () => {
    expect(
      configValue(config, "app_dir"),
      "project.app_dir must point at the app root so `npm audit` scans its lockfile",
    ).toBe(APP_DIR);
  });

  it("TST-060 — the app directory actually holds the manifest", () => {
    // The path the config points at must contain package.json, otherwise the
    // checks resolve nothing — the exact failure this test exists to catch.
    const appDir = fileURLToPath(new URL(`../../../${APP_DIR}`, import.meta.url));
    expect(() => readFileSync(`${appDir}/package.json`, "utf8")).not.toThrow();
  });
});
