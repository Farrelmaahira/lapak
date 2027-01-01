import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const topLevelFunction =
  ":matches(FunctionDeclaration, ExportDefaultDeclaration:has(> FunctionDeclaration), ExportNamedDeclaration:has(> FunctionDeclaration))";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/app/api/**/route.ts"],
    rules: {
      "max-lines": ["error", 100],
      "no-restricted-syntax": [
        "error",
        {
          selector: `Program > ${topLevelFunction} ~ ${topLevelFunction}`,
          message: "Satu file hanya boleh berisi satu fungsi.",
        },
      ],
      "@typescript-eslint/no-empty-object-type": [
        "error",
        { allowInterfaces: "with-single-extends" },
      ],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { varsIgnorePattern: "^_", destructuredArrayIgnorePattern: "^_", argsIgnorePattern: "^_" },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "generated/**",
    "gridshift/**",
  ]),
]);

export default eslintConfig;
