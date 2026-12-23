import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type MonoLabelProps = ComponentPropsWithoutRef<"p"> & {
  size?: "sm" | "md";
  as?: "p" | "span" | "h2" | "h3" | "h4" | "dt" | "dd";
};

const sizeClasses = { sm: "text-mono-sm", md: "text-mono-md" };

export function MonoLabel({
  size = "sm",
  as: Element = "p",
  className,
  ...props
}: MonoLabelProps) {
  return (
    <Element
      className={cn("font-mono uppercase", sizeClasses[size], className)}
      {...props}
    />
  );
}
