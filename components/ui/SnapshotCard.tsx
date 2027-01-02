import { MonoLabel } from "@/components/ui/MonoLabel";
import { themeClasses, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { Snapshot, SnapshotBlock, SnapshotSpan } from "@/types/project";

type SnapshotCardProps = Snapshot & {
  theme: Theme;
  className?: string;
};

// The sizes and hairlines below come straight from the design.
const styles = {
  dark: {
    card: "bg-dark-surface-container",
    strong: "text-bone",
    pill: "bg-dark-surface",
    track: "bg-bone/15",
    hairline: "border-bone/12",
  },
  light: {
    card: "bg-light-surface-raised",
    strong: "text-ink",
    pill: "bg-light-surface",
    track: "bg-ink/10",
    hairline: "border-ink/12",
  },
} as const;

const gaps = { xs: "gap-xs", sm: "gap-sm", bars: "gap-1.5" };

const lineSizes = {
  small: "text-[13px]",
  code: "font-mono text-[12px]",
  compact: "text-[13px] leading-[18px]",
};

const barFills = {
  full: { width: "w-full", dark: "bg-bone", light: "bg-ink" },
  most: { width: "w-3/4", dark: "bg-accent", light: "bg-accent" },
  half: { width: "w-1/2", dark: "bg-bone/50", light: "bg-ink/50" },
};

function Span({ span, theme }: { span: SnapshotSpan; theme: Theme }) {
  if (typeof span === "string") return span;

  return (
    <span
      className={cn(
        span.mono && "font-mono",
        span.bold && "font-bold",
        span.tone === "strong" && styles[theme].strong,
        span.tone === "muted" && themeClasses[theme].muted,
      )}
    >
      {span.text}
    </span>
  );
}

function Stepper({ value, theme }: { value: number; theme: Theme }) {
  const muted = themeClasses[theme].muted;

  return (
    <>
      <span className={muted}>−</span>
      <span className="font-bold">{value}</span>
      <span className={muted}>+</span>
    </>
  );
}

function Block({ block, theme }: { block: SnapshotBlock; theme: Theme }) {
  const { muted } = themeClasses[theme];
  const { strong, track, hairline } = styles[theme];

  switch (block.kind) {
    case "line":
      return (
        <p
          className={cn(
            block.size && lineSizes[block.size],
            block.muted && muted,
            block.bold && "font-bold",
            block.breakAll && "leading-[17px] break-all",
          )}
        >
          {block.spans.map((span, index) => (
            <Span key={index} span={span} theme={theme} />
          ))}
        </p>
      );
    case "group":
      return (
        <div>
          {block.blocks.map((child, index) => (
            <Block key={index} block={child} theme={theme} />
          ))}
        </div>
      );
    case "tags":
      return (
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {block.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "rounded-full border px-2 py-0.5 font-mono text-[10px]",
                hairline,
                muted,
              )}
            >
              {tag}
            </span>
          ))}
          {/* Part of the picture of the product, not a real link. */}
          {block.action && (
            <span className="decoration-bone/40 ml-1 text-[12px] underline underline-offset-2">
              {block.action}
            </span>
          )}
        </div>
      );
    case "progress":
      return (
        <div
          aria-hidden="true"
          className={cn("h-1.5 w-full overflow-hidden rounded-full", track)}
        >
          <div className="bg-accent h-full w-full rounded-full" />
        </div>
      );
    case "week":
      return (
        <div
          aria-hidden="true"
          className={cn(
            "grid grid-cols-7 gap-1 text-center font-mono text-[10px]",
            muted,
          )}
        >
          {block.days.map((day, index) => (
            <span
              key={index}
              className={cn(
                "rounded py-0.5",
                index === block.active
                  ? cn("bg-accent/20 border-accent/60 border", strong)
                  : "bg-bone/5",
              )}
            >
              {day}
            </span>
          ))}
        </div>
      );
    case "bars":
      return (
        <div className="flex flex-col gap-1.5 text-[13px] leading-[17px]">
          {block.rows.map((row) => (
            <div
              key={row.label}
              className="gap-sm flex items-center justify-between"
            >
              <span>{row.label}</span>
              <span
                aria-hidden="true"
                className={cn("h-2 w-24 overflow-hidden rounded-full", track)}
              >
                <span
                  className={cn(
                    "block h-full rounded-full",
                    barFills[row.value].width,
                    barFills[row.value][theme],
                  )}
                />
              </span>
            </div>
          ))}
        </div>
      );
    case "stepper":
      return (
        <div
          aria-hidden="true"
          className={cn(
            "inline-flex items-center gap-3 self-start rounded-full border px-2.5 py-0.5 font-mono text-[12px]",
            hairline,
          )}
        >
          <Stepper value={block.value} theme={theme} />
        </div>
      );
    case "detail-stepper":
      return (
        <div className="gap-sm flex items-center justify-between pt-0.5">
          <span className={cn("text-[13px]", muted)}>{block.label}</span>
          <span
            aria-hidden="true"
            className={cn(
              "gap-sm inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[11px]",
              hairline,
            )}
          >
            <Stepper value={block.value} theme={theme} />
          </span>
        </div>
      );
    case "media":
      return (
        <div
          aria-hidden="true"
          className="bg-ink/90 border-ink/20 flex h-10 w-full items-center justify-between rounded-sm border px-2.5"
        >
          <span className="bg-accent h-2 w-2 rounded-full" />
          <span className="bg-bone/30 h-1 w-10 rounded-full" />
        </div>
      );
    case "dots":
      return (
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <span className="bg-ink h-1.5 w-3 rounded-full" />
          {[1, 2, 3].map((dot) => (
            <span key={dot} className="bg-ink/25 h-1.5 w-1.5 rounded-full" />
          ))}
        </div>
      );
    case "toggle":
      return (
        <div className="gap-sm flex items-center justify-between">
          <span className="text-[13px] font-bold">{block.label}</span>
          <span
            aria-hidden="true"
            className="bg-accent flex h-4 w-7 items-center justify-end rounded-full p-0.5"
          >
            <span className="bg-bone h-3 w-3 rounded-full" />
          </span>
        </div>
      );
    case "fields":
      return (
        <div aria-hidden="true" className="flex flex-col gap-1.5">
          <div className="border-bone/12 md:max-xl:border-bone/20 h-5 rounded-[6px] border" />
          <div className="border-bone/12 md:max-xl:border-bone/20 h-5 w-2/3 rounded-[6px] border" />
        </div>
      );
  }
}

export function SnapshotCard({
  theme: panelTheme,
  tone,
  title,
  gap,
  blocks,
  status,
  className,
}: SnapshotCardProps) {
  const theme = tone ?? panelTheme;
  const { muted, text } = themeClasses[theme];

  return (
    <div
      className={cn(
        "p-md gap-sm relative flex max-w-full flex-col rounded-[12px] border",
        styles[theme].hairline,
        text,
        styles[theme].card,
        panelTheme === "light" && "shadow-snapshot",
        className,
      )}
    >
      <MonoLabel
        as="h4"
        className={cn("text-[11px] leading-[15px] tracking-[0.07em]", muted)}
      >
        {title}
      </MonoLabel>
      <div
        className={cn(
          "font-body flex flex-col text-[14px] leading-[19px] font-medium",
          gaps[gap],
        )}
      >
        {blocks.map((block, index) => (
          <Block key={index} block={block} theme={theme} />
        ))}
      </div>
      <div className="pt-xs">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] leading-[14px] tracking-[0.07em] uppercase",
            styles[theme].hairline,
            styles[theme].pill,
            status.quiet && muted,
          )}
        >
          {!status.quiet && (
            <span
              aria-hidden="true"
              className="bg-accent h-1.5 w-1.5 rounded-full"
            />
          )}
          {status.label}
        </span>
      </div>
    </div>
  );
}
