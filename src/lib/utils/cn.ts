import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Custom tailwind-merge instance that recognizes GENZ DIGITAL's fluid
 * typography scale classes in `src/styles/globals.css` as `font-size` utilities
 * so pairing them with `text-*` color classes never strips the type scale.
 */
const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-2xl",
            "display-xl",
            "heading-lg",
            "heading-md",
            "heading-sm",
            "eyebrow",
            "body-lg",
            "body-md",
            "body-sm",
            "nav-item",
            "section-display",
            "capability-title",
            "capability-desc",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs));
}
