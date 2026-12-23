import type { ComponentPropsWithoutRef } from "react";

import { accentClasses, themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type StatementProps = Omit<ComponentPropsWithoutRef<"p">, "children"> & {
  theme: Theme | "accent";
  lines: readonly [string, string];
  as?: "p" | "h2";
};

export function Statement({
  theme,
  lines: [first, second],
  as: Element = "p",
  className,
  ...props
}: StatementProps) {
  const colours = theme === "accent" ? accentClasses : themeClasses[theme];

  return (
    <Element
      className={cn(
        "font-statement text-statement-lg-mobile md:text-statement-lg text-pretty",
        className,
      )}
      {...props}
    >
      <span className={cn("block", colours.text)}>{first}</span>
      <span className={cn("block", colours.secondary)}>{second}</span>
    </Element>
  );
}
