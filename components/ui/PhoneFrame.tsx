import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { FigureCaption } from "@/components/ui/FigureCaption";
import { themeClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

type PhoneFrameProps = Omit<ComponentPropsWithoutRef<"figure">, "title"> & {
  caption: { title: string; detail: string };
  children: ReactNode;
};

const dark = themeClasses.dark;

/** A dark bezel with a 520px scrolling screen, for a mobile screenshot. */
export function PhoneFrame({
  caption,
  children,
  className,
  ...props
}: PhoneFrameProps) {
  return (
    <figure className={cn("gap-md flex flex-col", className)} {...props}>
      <div className={cn("p-sm rounded-lg border", dark.card, dark.border)}>
        <div
          // A keyboard user needs to reach the scroll area to scroll it.
          tabIndex={0}
          role="region"
          aria-label={caption.title}
          className="h-[520px] overflow-y-auto rounded-md"
        >
          {children}
        </div>
      </div>

      <FigureCaption title={caption.title} detail={caption.detail} />
    </figure>
  );
}
