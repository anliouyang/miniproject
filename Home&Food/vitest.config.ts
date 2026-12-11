import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    coverage: {
      provider: "v8",
      // The whole logic tree, not a helpful subset (REQ-101 / TASK-018) — the
      // "98.64% overall" that measured two files was the defect this replaces.
      include: ["src/lib/**/*.ts"],
      // Every exclude is a module that is NOT pure logic and has no test this
      // cycle. Each one is named in test-strategy.md, and TST-071 asserts this
      // exact set, so broadening it is a deliberate, reviewable act rather than
      // a way to keep the gate green (RVW-142).
      exclude: [
        "src/lib/local-db/types.ts", // type-only declarations, no runtime
        "src/lib/supabase.ts", // dead module — TASK-010 removes it (RVW-151)
        "src/lib/db.ts", // app wiring + the boot announce
        "src/lib/i18n.ts", // i18next singleton configuration
        "src/lib/storage.ts", // browser storage adapter (quota/serialisation)
        "src/lib/clipboard.ts", // browser clipboard adapter
        "src/lib/translate.ts", // network translation IO (not called at runtime)
        "src/lib/shopping-export.ts", // file-download IO
        "src/lib/local-db/seed.ts", // imports the bundled JSON seed
      ],
      thresholds: { lines: 80 },
      reporter: ["text", "json-summary"],
    },
  },
});
