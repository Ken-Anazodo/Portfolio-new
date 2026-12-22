import type { ComponentPropsWithoutRef } from "react";

import { Card } from "@/components/ui/Card";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export type ProcessStep = { label: string; body: string };

type ProcessStepsProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  theme: Theme;
  steps: readonly ProcessStep[];
};

const threadWidth = 1200;
const threadInset = 60;

// Nodes sit evenly along the thread; the first and last are filled.
function nodeX(index: number, count: number) {
  if (count <= 1) return threadInset;
  return threadInset + (index * (threadWidth - 2 * threadInset)) / (count - 1);
}

const nodeFill: Record<Theme, string> = {
  dark: "fill-dark-surface",
  light: "fill-light-surface",
};

/** Steps as cards, with a thread and a node per step above them on desktop. */
export function ProcessSteps({
  theme,
  steps,
  className,
  ...props
}: ProcessStepsProps) {
  const classes = themeClasses[theme];

  return (
    <div className={cn("pt-lg relative", className)} {...props}>
      <svg
        aria-hidden="true"
        className="hidden h-12 w-full xl:block"
        viewBox="0 0 1200 48"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          className="stroke-accent"
          strokeWidth="1.5"
          d="M 60 24 C 220 4, 340 44, 520 24 C 700 4, 860 44, 1140 24"
        />
        {steps.map((step, index) => {
          const isEnd = index === 0 || index === steps.length - 1;
          return (
            <circle
              key={step.label}
              cx={nodeX(index, steps.length)}
              cy="24"
              r="6"
              className={
                isEnd ? "fill-accent" : cn(nodeFill[theme], "stroke-accent")
              }
              strokeWidth={isEnd ? undefined : "2"}
            />
          );
        })}
      </svg>

      {/* From 1280px one equal column per step, whatever the step count. */}
      <ol className="gap-gutter pt-md grid grid-cols-1 xl:auto-cols-fr xl:grid-flow-col">
        {steps.map((step) => (
          <li key={step.label} className="flex">
            <Card as="article" theme={theme} className="w-full">
              <MonoLabel size="md" className={classes.text}>
                {step.label}
              </MonoLabel>
              <p className={cn("text-body-md font-body", classes.muted)}>
                {step.body}
              </p>
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
}
