import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { FigureCaption } from "@/components/ui/FigureCaption";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { themeClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";

export type BrowserFrameHeight = 540 | 600 | 640;

type BrowserFrameProps = Omit<ComponentPropsWithoutRef<"figure">, "title"> & {
  /** Text in the URL bar. */
  url: string;
  /** Accent label on the right of the bar. */
  barLabel?: string;
  /** Show the three window dots on the left of the bar. */
  windowDots?: boolean;
  /**
   * Height of the scrolling viewport. Without it `children` render as they
   * are, with no scroll area.
   */
  viewportHeight?: BrowserFrameHeight;
  caption: { title: string; detail: string };
  children: ReactNode;
};

const viewportClasses: Record<BrowserFrameHeight, string> = {
  540: "h-[540px]",
  600: "h-[600px]",
  640: "h-[640px]",
};

const dark = themeClasses.dark;

/** A dark browser window (URL bar and caption) around a page screenshot. */
export function BrowserFrame({
  url,
  barLabel = "Scroll ↕",
  windowDots = false,
  viewportHeight,
  caption,
  children,
  className,
  ...props
}: BrowserFrameProps) {
  return (
    <figure className={cn("gap-md flex flex-col", className)} {...props}>
      <div
        className={cn(
          "overflow-hidden rounded-lg border",
          dark.card,
          dark.border,
        )}
      >
        <div
          className={cn(
            "px-md py-sm gap-md flex items-center justify-between border-b",
            dark.border,
          )}
        >
          {windowDots && (
            <div aria-hidden="true" className="gap-xs flex items-center">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="bg-bone/25 size-2.5 rounded-full" />
              ))}
            </div>
          )}
          <MonoLabel as="span" className={cn("normal-case", dark.muted)}>
            {url}
          </MonoLabel>
          <MonoLabel as="span" className={dark.label}>
            {barLabel}
          </MonoLabel>
        </div>

        {viewportHeight ? (
          <div
            // A keyboard user needs to reach the scroll area to scroll it.
            tabIndex={0}
            role="region"
            aria-label={caption.title}
            className={cn("overflow-y-auto", viewportClasses[viewportHeight])}
          >
            {children}
          </div>
        ) : (
          children
        )}
      </div>

      <FigureCaption title={caption.title} detail={caption.detail} />
    </figure>
  );
}
