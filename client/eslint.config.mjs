import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([
    "dist/**",
    "build/**",
    "coverage/**",
    "node_modules/**",
  ]),
]);
