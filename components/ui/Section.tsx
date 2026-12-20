import type { ComponentPropsWithoutRef } from "react";

import { accentClasses, themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  theme: Theme | "accent";
};

export function Section({ theme, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "px-margin py-section relative",
        theme === "accent"
          ? accentClasses.section
          : [themeClasses[theme].surface, themeClasses[theme].text],
        className,
      )}
      {...props}
    />
  );
}
