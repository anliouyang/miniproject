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
      include: [
        "src/lib/recipe-filter.ts",
        "src/lib/recommendation.ts",
        // Sprint-2 integration surfaces — the strategy claims ≥80% on the new
        // pure modules *and* these; without them the target was unenforceable
        // (RVW-095).
        "src/lib/shopping-list-action.ts",
        "src/lib/local-db/migrations.ts",
        "src/lib/local-db/storage-error.ts",
      ],
      thresholds: { lines: 80 },
      reporter: ["text", "json-summary"],
    },
  },
});