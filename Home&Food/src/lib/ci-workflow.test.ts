import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * TST-072 — the CI workflow runs the four checks and can fail (TASK-007; REQ-102).
 *
 * Policy level (DES-010): a static scan of `.github/workflows/ci.yml`. It pins
 * the parts that make the pipeline a real gate rather than a decoration — the
 * four commands from the app directory, both advisory levels as named steps,
 * SHA-pinned actions, a read-only token, and a lockfile install.
 *
 * The runtime half of TASK-007's acceptance — a deliberately broken ranking rule
 * turns the run red — can only be observed on GitHub after the commit is pushed;
 * it is recorded in the pull request / release notes, not asserted here.
 */

const WORKFLOW = fileURLToPath(
  new URL("../../../.github/workflows/ci.yml", import.meta.url),
);

const ci = () => readFileSync(WORKFLOW, "utf8");

describe("the CI workflow is a real gate (TASK-007; REQ-102)", () => {
  it("TST-072 — runs the four checks from the app directory (REQ-102)", () => {
    const text = ci();
    for (const command of [
      "npm run typecheck",
      "npm test",
      "npm run lint",
      "npm run build",
    ]) {
      expect(text, `missing: ${command}`).toContain(command);
    }
    // The app lives in Home&Food/ — the root has no manifest (TASK-019).
    expect(text).toContain("working-directory: Home&Food");
  });

  it("TST-072 — carries both advisory gates as named steps (DES-010)", () => {
    const text = ci();
    expect(text).toContain("npm audit --omit=dev --audit-level=moderate");
    expect(text).toContain("npm audit --audit-level=high");
  });

  it("TST-072 — pins every action to a commit SHA and takes a read-only token", () => {
    const text = ci();
    const uses = [...text.matchAll(/^\s*uses:\s*(\S+)/gm)].map((m) => m[1]);
    expect(uses.length).toBeGreaterThan(0);
    for (const ref of uses) {
      expect(ref, `action not pinned to a SHA: ${ref}`).toMatch(/@[0-9a-f]{40}$/);
    }
    expect(text).toMatch(/permissions:\s*\n\s*contents:\s*read/);
    // A lockfile install, so CI runs the versions the lock pins (DES-010).
    expect(text).toContain("npm ci");
  });

  it("TST-072 — needs no secret (INT-001: the app is local-first)", () => {
    const text = ci();
    expect(text).not.toMatch(/\$\{\{\s*secrets\./);
    expect(text).not.toMatch(/secrets:/);
  });
});
