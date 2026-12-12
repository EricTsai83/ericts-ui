// Mirrors shadcn/ui's Prettier setup (sorted imports, sorted Tailwind classes),
// keeping this repo's semicolons.
/** @type {import("prettier").Config} */
const config = {
  endOfLine: "lf",
  semi: true,
  singleQuote: false,
  tabWidth: 2,
  trailingComma: "all",
  printWidth: 80,
  importOrder: [
    "^(react/(.*)$)|^(react$)",
    "^(next/(.*)$)|^(next$)",
    "<THIRD_PARTY_MODULES>",
    "",
    "^@/lib/(.*)$",
    "^@/hooks/(.*)$",
    "^@/components/ui/(.*)$",
    "^@/components/(.*)$",
    "^@/registry/(.*)$",
    "^@/app/(.*)$",
    "^@/(.*)$",
    "",
    "^[./]",
  ],
  importOrderParserPlugins: ["typescript", "jsx", "decorators-legacy"],
  plugins: [
    "@ianvs/prettier-plugin-sort-imports",
    "prettier-plugin-tailwindcss",
  ],
  tailwindStylesheet: "./app/globals.css",
  tailwindFunctions: ["cn", "cva"],
  overrides: [
    {
      // The Usage examples on the Facet pages are code a reader copies, set
      // in a well about 100 characters wide: a prop such as
      // `render={<Button … />}` stays on its line, and the imports stay one
      // block, so a folded well counts them as one run.
      files: ["lib/facet-usage/*.tsx"],
      options: {
        printWidth: 100,
        // A multi-line opening tag ends on its last prop, never a lone `>`.
        bracketSameLine: true,
        importOrder: [
          "^(react/(.*)$)|^(react$)",
          "^(next/(.*)$)|^(next$)",
          "<THIRD_PARTY_MODULES>",
          "^@/lib/(.*)$",
          "^@/hooks/(.*)$",
          "^@/components/ui/(.*)$",
          "^@/components/(.*)$",
          "^@/(.*)$",
          "^[./]",
        ],
      },
    },
  ],
};

export default config;
