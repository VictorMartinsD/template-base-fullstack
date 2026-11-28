import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

const sharedRules = {
  // Code quality: força uso de const/let, nunca var
  "no-var": "error",
  "prefer-const": "warn",

  // Logs de inicialização e erros são úteis no processo do servidor.
  "no-console": [
    "warn",
    {
      allow: ["info", "warn", "error"],
    },
  ],

  // Code quality: evita lógica desnecessária
  "no-unreachable": "error",
  "no-duplicate-imports": "error",
};

const unusedVarsOptions = {
  argsIgnorePattern: "^_",
  varsIgnorePattern: "^_",
};

export default defineConfig([
  {
    ignores: ["node_modules/**", "dist/**", "coverage/**"],
  },

  // JavaScript e MJS
  {
    files: ["**/*.{js,mjs}"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.node,
    },
    rules: {
      ...sharedRules,

      "no-unused-vars": ["warn", unusedVarsOptions],
    },
  },

  // TypeScript
  {
    files: ["**/*.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.node,
    },
    rules: {
      ...sharedRules,

      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["warn", unusedVarsOptions],
    },
  },

  prettier,
]);
