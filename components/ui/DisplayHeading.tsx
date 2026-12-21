import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type DisplayHeadingLine = string | { text: string; className?: string };

type DisplayHeadingProps = Omit<ComponentPropsWithoutRef<"h2">, "children"> & {
  size: "giant" | "hero" | "section";
  lines: readonly DisplayHeadingLine[];
  as?: "h1" | "h2" | "h3";
};

const sizeClasses = {
  giant:
    // Below 390px the size shrinks so a word that fits at 390px still fits.
    "text-display-giant-mobile md:text-display-giant-tablet xl:text-display-giant md:text-center break-words max-md:[font-size:min(var(--text-display-giant-mobile),calc((100vw-2rem)/4.97))]",
  hero: "text-display-hero-mobile md:text-display-hero md:text-balance",
  section:
    "text-display-section-mobile md:text-display-section md:text-balance",
};

export function DisplayHeading({
  size,
  lines,
  as: Element = "h2",
  className,
  ...props
}: DisplayHeadingProps) {
  return (
    <Element
      className={cn("font-display uppercase", sizeClasses[size], className)}
      {...props}
    >
      {lines.map((line) => {
        const { text, className: lineClassName } =
          typeof line === "string" ? { text: line, className: "" } : line;

        return (
          <span key={text} className={cn("block", lineClassName)}>
            {text}
          </span>
        );
      })}
    </Element>
  );
}
