import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type DisplayHeadingLine = string | { text: string; className?: string };

type DisplayHeadingProps = Omit<ComponentPropsWithoutRef<"h2">, "children"> & {
  size: "giant" | "hero" | "section";
  lines: readonly DisplayHeadingLine[];
  as?: "h1" | "h2" | "h3";
};

const sizeClasses = {
  // `max-md:` because the desktop size keeps its own line height in the design.
  giant:
    "text-display-giant-mobile md:text-display-giant text-center break-words max-md:leading-none",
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
