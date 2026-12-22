import type { ComponentPropsWithoutRef } from "react";

import { MonoLabel } from "@/components/ui/MonoLabel";
import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

type FigureCaptionProps = Omit<
  ComponentPropsWithoutRef<"figcaption">,
  "title"
> & {
  title: string;
  detail: string;
  theme?: Theme;
};

/** Title on the left, quieter detail on the right. Goes inside a `<figure>`. */
export function FigureCaption({
  title,
  detail,
  theme = "dark",
  className,
  ...props
}: FigureCaptionProps) {
  return (
    <figcaption
      className={cn("gap-sm flex items-center justify-between", className)}
      {...props}
    >
      <MonoLabel as="span" className={themeClasses[theme].text}>
        {title}
      </MonoLabel>
      <MonoLabel as="span" className={themeClasses[theme].muted}>
        {detail}
      </MonoLabel>
    </figcaption>
  );
}
