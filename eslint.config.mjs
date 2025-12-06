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
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "app/generated/prisma/**",
    ],
  },
  {
    rules: {
      // Skip the empty interface rule
      "@typescript-eslint/no-empty-object-type": "off",
      
      // Skip the unescaped entities rule
      "react/no-unescaped-entities": "off",
      
      // Skip the Next.js img element warning
      "@next/next/no-img-element": "off",

      // ✅ Disable "no-explicit-any"
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
];

export default eslintConfig;
