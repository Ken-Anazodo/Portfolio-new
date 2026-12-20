import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge has to know the custom token names from app/globals.css.
// Without them it reads `text-mono-md` as a colour and drops it next to
// `text-ink`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-giant",
        "display-giant-mobile",
        "display-hero",
        "display-hero-mobile",
        "display-section",
        "display-section-mobile",
        "wordmark-lg",
        "wordmark-lg-mobile",
        "headline-about",
        "headline-about-mobile",
        "statement-lg",
        "statement-lg-mobile",
        "headline-md",
        "title-card",
        "body-md",
        "mono-md",
        "mono-sm",
      ],
      spacing: ["xs", "sm", "md", "gutter", "lg", "margin", "xl", "section"],
      ease: ["editorial-reveal", "link-wipe", "node-pop"],
    },
    classGroups: {
      duration: [{ duration: ["editorial-reveal", "link-wipe", "node-pop"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
