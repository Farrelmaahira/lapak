import "dotenv/config";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    include: ["src/**/*.eval.ts"],
    setupFiles: ["src/dummy/mock-business.ts"],
    testTimeout: 60_000,
  },
});
