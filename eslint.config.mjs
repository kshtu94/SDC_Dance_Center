import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // Adding rules for any variable to be used in a specified files   
   {
    rules: {
      // This will completely disable the rule for your entire project
      '@typescript-eslint/no-explicit-any': 'off',
    }
  },
];

export default eslintConfig;
