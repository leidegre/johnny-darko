import { palette } from "../palette.mjs";

// Haven't decided what to do about JSX...

// <tag>
// entity.name.tag.tsx
// meta.tag.without-attributes.tsx
// meta.block.tsx
// meta.function.tsx
// source.tsx

// <Component />
// support.class.component.tsx
// entity.name.tag.tsx
// meta.tag.tsx
// meta.jsx.children.tsx
// meta.tag.without-attributes.tsx
// meta.jsx.children.tsx
// meta.tag.without-attributes.tsx
// meta.block.tsx
// meta.function.tsx
// source.tsx

// <Component attribute />
//            ^^^^^^^^^
// entity.other.attribute-name.tsx
// meta.tag.attributes.tsx
// meta.tag.tsx
// meta.jsx.children.tsx
// meta.tag.without-attributes.tsx
// meta.jsx.children.tsx
// meta.tag.without-attributes.tsx
// meta.block.tsx
// meta.function.tsx
// source.tsx

const tsAndX = [
  "storage.type.class.ts",
  "storage.type.function.ts",
  "storage.type.interface.ts",
  "storage.type.ts",
  "storage.type.type.ts",
  "support.type.builtin.ts",
  "support.type.primitive.ts",
];

/** @type {TokenColor[]} */
export const tokenColors = [
  {
    scope: [
      ...tsAndX,
      ...tsAndX.map((x) => x + "x"),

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
