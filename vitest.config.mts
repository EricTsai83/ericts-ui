import { defineConfig } from "vitest/config";

export default defineConfig({
  // Resolve `@/…` exactly as tsconfig.json does, so tests and the app can
  // never disagree about where an import lands.
  resolve: { tsconfigPaths: true },
  test: {
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
    unstubGlobals: true,
  },
});
