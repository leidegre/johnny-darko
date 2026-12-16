import { palette } from "../palette.mjs";

/** @type {TokenColor[]} */
export const tokenColors = [
  {
    scope: [
      "storage.type.js",
      "storage.type.function.js",
      "storage.type.class.js",
      
      "storage.type.ts",
      "storage.type.function.ts",
      "storage.type.class.ts",
    ],
    settings: { foreground: palette.other },
  },
];
