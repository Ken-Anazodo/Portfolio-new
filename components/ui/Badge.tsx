import type { ComponentPropsWithoutRef } from "react";

import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "accent-tint"
  | "ink-tint"
  | "outline"
  | "solid"
  | "accent-text"
  | "ink-text"
  | "muted-text";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant: BadgeVariant;
  /** Only the `outline` variant depends on it. */
  theme?: Theme;
};

const pill = "px-sm py-xs rounded-full";

const variantClasses: Record<BadgeVariant, string> = {
  "accent-tint": cn(pill, "bg-accent/15 text-accent"),
  "ink-tint": cn(pill, "bg-ink/10 text-ink"),
  outline: cn(pill, "border"),
  solid: cn(pill, "bg-ink text-bone"),
  "accent-text": "text-accent",
  "ink-text": "text-ink",
  "muted-text": "text-muted-light",
};

export function Badge({
  variant,
  theme = "dark",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "text-mono-sm font-mono uppercase",
        variantClasses[variant],
        variant === "outline" && [
          themeClasses[theme].border,
          themeClasses[theme].text,
        ],
        className,
      )}
      {...props}
    />
  );
}
