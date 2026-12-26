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
  /**
   * Phones (below 768px) show no bar by default. Pass this to keep one, with
   * its own text and no window dots.
   */
  mobileBar?: { url: string; label: string };
  caption: { title: string; detail: string; mobile?: string };
  children: ReactNode;
};

const viewportClasses: Record<BrowserFrameHeight, string> = {
  // 360px from 768px to 1279px (the tablet export), 540px from 1280px.
  540: "h-[540px] md:max-xl:h-[360px]",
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
  mobileBar,
  caption,
  children,
  className,
  ...props
}: BrowserFrameProps) {
  return (
    <figure
      className={cn("gap-md flex flex-col max-md:gap-sm", className)}
      {...props}
    >
      <div
        className={cn(
          "overflow-hidden rounded-lg border",
          // Phones: screenshots sit in a padded box, without a bar.
          viewportHeight && "max-md:p-sm",
          dark.card,
          dark.border,
        )}
      >
        <div
          className={cn(
            "px-md py-sm gap-md flex items-center justify-between border-b max-md:gap-sm",
            mobileBar ? "max-md:py-xs" : "max-md:hidden",
            dark.border,
          )}
        >
          {windowDots && (
            <div
              aria-hidden="true"
              className="gap-xs flex shrink-0 items-center max-md:hidden"
            >
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="bg-bone/25 size-2.5 rounded-full" />
              ))}
            </div>
          )}
          <MonoLabel
            as="span"
            className={cn(
              "min-w-0 truncate normal-case",
              dark.muted,
              mobileBar && "max-md:hidden",
            )}
          >
            {url}
          </MonoLabel>
          {mobileBar && (
            <MonoLabel as="span" className={cn(dark.muted, "md:hidden")}>
              {mobileBar.url}
            </MonoLabel>
          )}
          <MonoLabel
            as="span"
            className={cn(
              dark.label,
              "shrink-0 whitespace-nowrap",
              mobileBar && "max-md:hidden",
            )}
          >
            {barLabel}
          </MonoLabel>
          {mobileBar && (
            <MonoLabel as="span" className={cn(dark.label, "md:hidden")}>
              {mobileBar.label}
            </MonoLabel>
          )}
        </div>

        {viewportHeight ? (
          <div
            // A keyboard user needs to reach the scroll area to scroll it.
            tabIndex={0}
            role="region"
            aria-label={caption.title}
            className={cn(
              "overflow-y-auto max-md:h-96 max-md:rounded-md",
              viewportClasses[viewportHeight],
            )}
          >
            {children}
          </div>
        ) : (
          children
        )}
      </div>

      <FigureCaption
        title={caption.title}
        detail={caption.detail}
        mobileTitle={caption.mobile}
      />
    </figure>
  );
}
