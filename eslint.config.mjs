import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const topLevelFunction =
  ":matches(FunctionDeclaration, ExportDefaultDeclaration:has(> FunctionDeclaration), ExportNamedDeclaration:has(> FunctionDeclaration))";

const topLevelArrow =
  ":matches(VariableDeclaration[declarations.0.init.type='ArrowFunctionExpression'], ExportNamedDeclaration[declaration.declarations.0.init.type='ArrowFunctionExpression'])";
const anyFunction = `:matches(${topLevelFunction}, ${topLevelArrow})`;

const anchorTag = {
  selector: "JSXOpeningElement[name.name='a']",
  message: "Pakai Link dari next/link, bukan <a>.",
};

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
        anchorTag,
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
  {
    // Front-end: arrow function di tingkat atas ikut dihitung sebagai fungsi.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/app/api/**", "src/**/server/**", "src/lib/auth/**", "src/**/*.test.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: `Program > ${anyFunction} ~ ${anyFunction}`,
          message: "Satu file hanya boleh berisi satu fungsi.",
        },
        anchorTag,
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
