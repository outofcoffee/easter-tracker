import js from "@eslint/js";
import globals from "globals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

// Flat-config equivalent of the previous .eslintrc.cjs, scoped to ts/tsx
// files like the old `--ext ts,tsx` lint script:
//   eslint:recommended + @typescript-eslint/recommended
//   + react-hooks classic recommended rules (rules-of-hooks, exhaustive-deps)
//   + react-refresh/only-export-components (Vite preset)
// The React Compiler-powered react-hooks rules introduced in v6/v7 are
// deliberately not enabled here; adopting them is a separate change.
const tsFiles = ["**/*.{ts,tsx}"];

export default [
  { ignores: ["dist/**"] },
  { files: tsFiles, ...js.configs.recommended },
  ...tsPlugin.configs["flat/recommended"].map((config) => ({
    files: tsFiles,
    ...config,
  })),
  {
    files: tsFiles,
    languageOptions: {
      ecmaVersion: 2020,
      globals: { ...globals.es2020, ...globals.browser },
    },
    linterOptions: { reportUnusedDisableDirectives: "warn" },
  },
  {
    files: tsFiles,
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
  { files: tsFiles, ...reactRefresh.configs.vite },
];
