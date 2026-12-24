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
  /** On phones (below 768px) this one line replaces the title and detail. */
  mobileTitle?: string;
  theme?: Theme;
};

/** Title on the left, quieter detail on the right. Goes inside a `<figure>`. */
export function FigureCaption({
  title,
  detail,
  mobileTitle,
  theme = "dark",
  className,
  ...props
}: FigureCaptionProps) {
  return (
    <figcaption
      className={cn("gap-sm flex items-center justify-between", className)}
      {...props}
    >
      {mobileTitle && (
        <MonoLabel
          as="span"
          className={cn(themeClasses[theme].text, "md:hidden")}
        >
          {mobileTitle}
        </MonoLabel>
      )}
      <MonoLabel
        as="span"
        className={cn(themeClasses[theme].text, mobileTitle && "max-md:hidden")}
      >
        {title}
      </MonoLabel>
      <MonoLabel
        as="span"
        className={cn(
          themeClasses[theme].muted,
          mobileTitle && "max-md:hidden",
        )}
      >
        {detail}
      </MonoLabel>
    </figcaption>
  );
}
