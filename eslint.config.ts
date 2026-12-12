import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".agents/**",
    ".next/**",
    ".source/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Usage examples written against an installed project's paths.
    "lib/facet-usage/**",
  ]),
]);

export default eslintConfig;
