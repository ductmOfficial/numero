import { defineConfig } from "vitest/config";

export default defineConfig({
  // tsconfig keeps JSX for Next.js; compile it here for component tests.
  oxc: { jsx: { runtime: "automatic" } },
  test: {
    environment: "jsdom",
    include: ["{lib,components,content}/**/*.test.{ts,tsx}"],
    setupFiles: ["./vitest.setup.ts"],
    coverage: {
      include: ["{lib,components,content}/**/*.{ts,tsx}"],
      // og.tsx renders with next/og at build time; the browser tests fetch its images.
      exclude: ["**/*.test.{ts,tsx}", "lib/og.tsx"],
      thresholds: { lines: 90, functions: 90, branches: 90, statements: 90 },
    },
  },
});
