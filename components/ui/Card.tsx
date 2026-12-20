import type { ComponentPropsWithoutRef } from "react";

import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type CardProps = ComponentPropsWithoutRef<"div"> & {
  theme: Theme;
  variant?: "elevated" | "outline";
  as?: "div" | "article";
};

export function Card({
  theme,
  variant = "elevated",
  as: Element = "div",
  className,
  ...props
}: CardProps) {
  return (
    <Element
      className={cn(
        "gap-sm p-md flex flex-col rounded-md border",
        themeClasses[theme].border,
        variant === "elevated" && themeClasses[theme].card,
        className,
      )}
      {...props}
    />
  );
}
