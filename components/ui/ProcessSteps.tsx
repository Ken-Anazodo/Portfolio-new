import type { ComponentPropsWithoutRef, CSSProperties } from "react";

import { Card } from "@/components/ui/Card";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export type ProcessStep = {
  label: string;
  body: string;
  /** Shorter text for phones (below 768px). */
  mobileBody?: string;
};

type ProcessStepsProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  theme: Theme;
  steps: readonly ProcessStep[];
};

type StepsStyle = CSSProperties & { "--process-steps": number };

const nodeClasses: Record<Theme, string> = {
  dark: "bg-dark-surface",
  light: "bg-light-surface",
};

// With n steps, the columns need at least n * 13.5rem plus the n - 1 gaps
// between them. Below that width the list scrolls sideways instead of
// squeezing the cards. 13.5rem keeps five steps unscrolled at 1280px.
const minWidth = [
  // Tablet (1024px up): 10rem keeps five steps unscrolled at 1024px.
  "lg:min-w-[calc(var(--process-steps)*10rem+(var(--process-steps)-1)*var(--spacing-gutter))]",
  "xl:min-w-[calc(var(--process-steps)*13.5rem+(var(--process-steps)-1)*var(--spacing-gutter))]",
];

// The thread runs from the first node to the last: half a column in from
// each side (a column is the width without the gaps, divided by n).
// Written out in full because Tailwind only finds complete class names.
const threadSpan =
  "left-[calc((100%-(var(--process-steps)-1)*var(--spacing-gutter))/(2*var(--process-steps)))] w-[calc(100%-(100%-(var(--process-steps)-1)*var(--spacing-gutter))/var(--process-steps))]";

/**
 * Steps as cards. Below 768px they are one box with a thread down its side.
 * From 768px to 1023px they sit in two columns under a decorative thread with
 * evenly spaced nodes. From 1024px each step gets an equal column with a
 * thread node above it, and a list too wide for the container scrolls
 * sideways (thread and cards together).
 */
export function ProcessSteps({
  theme,
  steps,
  className,
  "aria-label": ariaLabel = "Process steps",
  ...props
}: ProcessStepsProps) {
  if (steps.length === 0) return null;

  const classes = themeClasses[theme];
  const style: StepsStyle = { "--process-steps": steps.length };

  return (
    <div className={cn("pt-lg relative max-md:pt-0", className)} {...props}>
      <div
        // A keyboard user needs to reach the scroll area to scroll it.
        tabIndex={0}
        role="region"
        aria-label={ariaLabel}
        className="focus-visible:outline-accent lg:overflow-x-auto"
      >
        <div className={cn("relative", minWidth)} style={style}>
          {steps.length > 1 && (
            <div
              aria-hidden="true"
              className="mb-md relative hidden h-12 md:block lg:hidden"
            >
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 1200 48"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  className="stroke-accent"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  d="M 60 24 C 220 4, 340 44, 520 24 C 700 4, 860 44, 1140 24"
                />
              </svg>
              {steps.map((step, index) => {
                const isEnd = index === 0 || index === steps.length - 1;
                return (
                  <span
                    key={`${index}-${step.label}`}
                    style={{
                      left: `${5 + (90 * index) / (steps.length - 1)}%`,
                    }}
                    className={cn(
                      "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full",
                      isEnd
                        ? "bg-accent size-3"
                        : cn(
                            nodeClasses[theme],
                            "border-accent size-3.5 border-2",
                          ),
                    )}
                  />
                );
              })}
            </div>
          )}

          {steps.length > 1 && (
            <svg
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute top-0 hidden h-12 lg:block",
                threadSpan,
              )}
              viewBox="0 0 1080 48"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                className="stroke-accent"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                d="M 0 24 C 160 4, 280 44, 460 24 C 640 4, 800 44, 1080 24"
              />
            </svg>
          )}

          <ol
            className={cn(
              "gap-gutter grid grid-cols-1 md:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col",
              // Phones: one bordered box, the thread runs down its left side.
              "max-md:gap-0 max-md:rounded-md max-md:border max-md:p-md",
              classes.border,
            )}
          >
            {steps.map((step, index) => {
              const isEnd = index === 0 || index === steps.length - 1;
              return (
                <li
                  key={`${index}-${step.label}`}
                  className="flex flex-col max-md:flex-row max-md:gap-md"
                >
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center md:hidden"
                  >
                    <span
                      className={cn(
                        "mt-xs size-3 shrink-0 rounded-full",
                        isEnd
                          ? "bg-accent"
                          : cn(nodeClasses[theme], "border-accent border-2"),
                      )}
                    />
                    {index < steps.length - 1 && (
                      <span className="bg-accent -mb-xs w-px flex-1" />
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="mb-md hidden h-12 items-center justify-center lg:flex"
                  >
                    <span
                      className={cn(
                        "rounded-full",
                        isEnd
                          ? "bg-accent size-3"
                          : cn(
                              nodeClasses[theme],
                              "border-accent size-3.5 border-2",
                            ),
                      )}
                    />
                  </div>
                  <Card
                    as="article"
                    theme={theme}
                    className={cn(
                      "w-full flex-1",
                      // Phones: no card of its own, the box holds the steps.
                      "max-md:gap-xs max-md:border-0 max-md:bg-transparent max-md:p-0",
                      index < steps.length - 1 && "max-md:pb-md",
                    )}
                  >
                    <MonoLabel size="md" className={classes.text}>
                      {step.label}
                    </MonoLabel>
                    <p className={cn("text-body-md font-body", classes.muted)}>
                      {step.mobileBody ? (
                        <>
                          <span className="md:hidden">{step.mobileBody}</span>
                          <span className="max-md:hidden">{step.body}</span>
                        </>
                      ) : (
                        step.body
                      )}
                    </p>
                  </Card>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
