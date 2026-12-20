import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type StatusDotProps = ComponentPropsWithoutRef<"span">;

export function StatusDot({ className, ...props }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("bg-accent h-2 w-2 rounded-full", className)}
      {...props}
    />
  );
}
