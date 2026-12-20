import type { ComponentPropsWithoutRef } from "react";

import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type ChipProps = ComponentPropsWithoutRef<"span"> & {
  theme: Theme;
};

export function Chip({ theme, className, ...props }: ChipProps) {
  return (
    <span
      className={cn(
        "px-md py-xs text-mono-sm rounded-full border font-mono uppercase",
        themeClasses[theme].chip,
        className,
      )}
      {...props}
    />
  );
}
