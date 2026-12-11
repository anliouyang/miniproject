import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * TST-061 — policy test (REQ-102 / RVW-103).
 *
 * REQ-102 targets "no new `any` introduced", but a green `tsc` run does not
 * measure that — `any` compiles. This static scan reads the sprint's changed
 * `.ts` / `.tsx` sources (from `git diff main...HEAD`) and fails, naming the
 * file and line, when a `: any` annotation or `as any` assertion appears outside
 * the test fixtures.
 *
 * When git or the `main` base is unavailable (shallow clone, detached HEAD, CI
 * without history) it falls back to the whole source tree. The project's
 * baseline is zero, so the fallback is strictly stronger, never weaker — the
 * count REQ-102 asks for stays honestly measured either way.
 */

// .../Home&Food/src/lib/no-any-policy.test.ts -> <repo root>/ and <app>/src
const REPO_ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const SRC_ROOT = fileURLToPath(new URL("..", import.meta.url));

/** A non-test TypeScript source file. */
const isSource = (file: string) =>
  /\.(ts|tsx)$/.test(file) && !/\.test\.tsx?$/.test(file);

/** `: any` annotations and `as any` assertions, ignoring line comments. */
const EXPLICIT_ANY = /(:\s*any\b)|(\bas\s+any\b)/;

/**
 * The sprint's changed source files, repo-relative. Empty when git cannot name
 * a base — the caller then falls back to a full source scan.
 */
function changedSourceFiles(): string[] {
  for (const base of ["main", "origin/main"]) {
    try {
      const out = execFileSync(
        "git",
        ["-C", REPO_ROOT, "diff", "--name-only", `${base}...HEAD`],
        { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
      );
      return out
        .split("\n")
        .map((line) => line.trim())
        .filter((file) => file.includes("/src/") && isSource(file));
    } catch {
      // No such base, or no git at all — try the next, then fall back.
    }
  }
  return [];
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function offenders(files: string[]): string[] {
  const hits: string[] = [];
  for (const file of files) {
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, i) => {
        const code = line.replace(/\/\/.*$/, "");
        if (EXPLICIT_ANY.test(code)) {
          hits.push(`${relative(REPO_ROOT, file)}:${i + 1} :: ${line.trim()}`);
        }
      });
  }
  return hits;
}

describe("no new `any` — REQ-102 policy", () => {
  it("TST-061 — the sprint's changed sources introduce no `: any` / `as any`", () => {
    const changed = changedSourceFiles();
    const files =
      changed.length > 0
        ? changed.map((file) => join(REPO_ROOT, file))
        : walk(SRC_ROOT).filter(isSource);

    expect(offenders(files), "new `any` is forbidden by REQ-102").toEqual([]);
  });
});
