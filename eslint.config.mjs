import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([
    ".next/**",
    "out/**",
    ".tools/**",
    "docs/generated/**",
    ".venv/**",
    "venv/**",
    "next-env.d.ts",
  ]),
]);
