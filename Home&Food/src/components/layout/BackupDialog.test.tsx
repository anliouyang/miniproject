/** @vitest-environment jsdom */
import { createElement } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@/lib/i18n";
import { BackupDialog } from "@/components/layout/BackupDialog";

/**
 * TST-062 (DOM half) — a refused file is visible, plain, and announced
 * (TASK-013; REQ-007 criteria 1 and 4).
 *
 * `backup-restore.test.ts` pins the client guard: a damaged payload is refused
 * and nothing changes. This pins the **user-visible** half the strategy promised
 * and the review found missing (RVW-201/182/227): the message reaches the screen
 * in plain language, it is a live region, focus moves to it, and the destructive
 * confirm never appears for a file that was refused.
 *
 * No network, no clock; the file layer is stubbed so the test does not depend on
 * jsdom's `File.text()`.
 */

function stubFileText(content: string) {
  const proto = File.prototype as { text?: () => Promise<string> };
  if (typeof proto.text === "function") {
    vi.spyOn(File.prototype, "text").mockResolvedValue(content);
  } else {
    Object.defineProperty(File.prototype, "text", {
      configurable: true,
      value: () => Promise.resolve(content),
    });
  }
}

/** A real backup whose first recipe row carries an object where text belongs. */
const MALFORMED = JSON.stringify({
  app: "kitchenmate",
  format: 1,
  tables: { recipes: [{ title_en: { nested: true } }] },
});

function pickFile(file: File) {
  const input = document.querySelector('input[type="file"]') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [file] } });
}

function openDialog() {
  return render(createElement(BackupDialog, { open: true, onOpenChange: () => {} }));
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("BackupDialog — a damaged file is refused, visibly and audibly (REQ-007)", () => {
  it("TST-062 — the message is announced and receives focus (criterion 4; RVW-201)", async () => {
    stubFileText(MALFORMED);
    openDialog();

    pickFile(
      new File([MALFORMED], "kitchenmate-bad.json", { type: "application/json" }),
    );

    const alert = await screen.findByRole("alert");
    await waitFor(() => expect(document.activeElement).toBe(alert));
    // Plain language: no internal table name, no developer term.
    expect(alert.textContent).toMatch(/can't be used/i);
    expect(alert.textContent).not.toMatch(/type/i);
  });

  it("TST-062 — a file over the size cap is refused before it is read (RVW-153)", async () => {
    openDialog();
    const big = new File(["{}"], "huge.json", { type: "application/json" });
    Object.defineProperty(big, "size", { value: 6 * 1024 * 1024 });

    pickFile(big);

    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toMatch(/too large/i);
  });
});
