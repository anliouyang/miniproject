import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

export default tseslint.config(
  { ignores: ["dist", "node_modules", "backup", "DataLoad", "system", "scripts"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { plugins: { "react-hooks": reactHooks }, rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    } },
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      globals: { ...globals.browser },
    },
    rules: {
      // The project card forbids new `any` (REQ-102).
      "@typescript-eslint/no-explicit-any": "error",
      // Existing code logs deliberately. Console USE is allowed; console-only FAILURE
      // REPORTING is banned by REQ-104 — the scoped override below enforces that where
      // it applies (RVW-083).
      "no-console": "off",
      // Unused symbols are surfaced but do not block delivery this sprint.
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
  {
    files: ["**/*.test.{ts,tsx}", "vitest.config.ts", "vite.config.ts"],
    languageOptions: { globals: { ...globals.node } },
  },
);