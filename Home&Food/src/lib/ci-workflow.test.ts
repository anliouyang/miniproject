import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * TST-072 — the CI workflow runs the four checks and can fail (TASK-007; REQ-102).
 *
 * Policy level (DES-010). Hardened after review (RVW-224/160): the first version
 * asserted `toContain` over the raw file, so a commented-out step — or a
 * command named inside a comment — satisfied it, and the SHA check accepted any
 * 40 hex characters. This reads **active lines only** (comments stripped) and
 * requires each command to be a step's own `run:` value.
 *
 * The runtime half of TASK-007's acceptance — a deliberately broken ranking rule
 * turns the run red — can only be observed on GitHub, and is recorded in the
 * release notes rather than asserted here.
 */

const WORKFLOW = fileURLToPath(
  new URL("../../../.github/workflows/ci.yml", import.meta.url),
);

/** Lines that actually execute: comments (whole-line and trailing) removed. */
function activeLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/\s#.*$/, ""))
    .filter((line) => {
      const t = line.trim();
      return t.length > 0 && !t.startsWith("#");
    });
}

const ci = () => readFileSync(WORKFLOW, "utf8");

describe("the CI workflow is a real gate (TASK-007; REQ-102)", () => {
  it("TST-072 — runs the four checks as steps, from the app directory (REQ-102)", () => {
    const lines = activeLines(ci());

    for (const command of [
      "npm run typecheck",
      "npm test",
      "npm run lint",
      "npm run build",
    ]) {
      // A `run:` value, not something a comment claims (RVW-224).
      expect(
        lines.some((l) => l.trim() === `run: ${command}`),
        `${command} is not a run step`,
      ).toBe(true);
    }
    // The app lives in Home&Food/ — the root has no manifest (TASK-019).
    expect(lines.some((l) => l.trim() === "working-directory: Home&Food")).toBe(true);
  });

  it("TST-072 — carries both advisory gates as steps (DES-010)", () => {
    const lines = activeLines(ci());
    expect(
      lines.some((l) =>
        l.trim() === "run: npm audit --omit=dev --audit-level=moderate",
      ),
    ).toBe(true);
    expect(lines.some((l) => l.trim() === "run: npm audit --audit-level=high")).toBe(
      true,
    );
  });

  it("TST-072 — pins every action to a commit SHA and takes a read-only token", () => {
    const lines = activeLines(ci());
    const uses = lines
      .map((l) => /^\s*uses:\s*(\S+)/.exec(l)?.[1])
      .filter((r): r is string => Boolean(r));
    expect(uses.length).toBeGreaterThan(0);
    for (const ref of uses) {
      expect(ref, `action not pinned to a SHA: ${ref}`).toMatch(/@[0-9a-f]{40}$/);
    }
    expect(lines.some((l) => l.trim() === "contents: read")).toBe(true);
    expect(lines.some((l) => l.trim() === "run: npm ci")).toBe(true);
  });

  it("TST-072 — needs no secret (INT-001: the app is local-first)", () => {
    const text = ci();
    expect(text).not.toMatch(/\$\{\{\s*secrets\./);
    expect(text).not.toMatch(/secrets:/);
  });
});
