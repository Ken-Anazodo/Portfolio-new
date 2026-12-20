import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { themeClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { MockupBody, Project } from "@/types/project";

export type ProjectArt = {
  /** Shapes drawn inside a 64×64 line-art viewBox. */
  icon: ReactNode;
  /** `below` the mockups on its own row, or `beside` the third one. */
  iconPlacement: "below" | "beside";
  /** Thread path and node in a 1440×900 viewBox. */
  thread: { path: string; node: { x: number; y: number } };
};

type ProjectCardProps = Omit<Project, "id"> &
  ProjectArt & { className?: string };

const bars = [
  "h-6 bg-ink/20",
  "h-10 bg-ink/40",
  "h-8 bg-ink/30",
  "h-14 bg-accent",
  "h-11 bg-ink",
];

function MockupContent({ body, muted }: { body: MockupBody; muted: string }) {
  if (body.kind === "chart") {
    return (
      <div aria-hidden="true" className="gap-sm pt-sm flex h-14 items-end">
        {bars.map((bar) => (
          <span key={bar} className={cn("w-4 rounded-sm", bar)} />
        ))}
      </div>
    );
  }

  return (
    <p
      className={cn(
        body.kind === "code"
          ? "text-mono-sm font-mono tabular-nums"
          : "font-body text-body-md",
        muted,
      )}
    >
      {body.text}
    </p>
  );
}

export function ProjectCard({
  theme,
  category,
  tagline,
  title,
  mockups,
  stack,
  link,
  icon,
  iconPlacement,
  thread,
  className,
}: ProjectCardProps) {
  const colours = themeClasses[theme];

  return (
    <article
      className={cn(
        "px-margin py-section relative flex min-h-screen flex-col justify-between overflow-hidden border-t",
        colours.surface,
        colours.text,
        colours.border,
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          className="stroke-accent/70"
          strokeWidth="1.5"
          d={thread.path}
        />
        <circle
          cx={thread.node.x}
          cy={thread.node.y}
          r="5"
          className="fill-accent"
        />
      </svg>

      <header className="gap-md pt-lg relative z-10 flex flex-wrap items-center justify-between">
        <MonoLabel as="span" size="md" className={colours.label}>
          {category}
        </MonoLabel>
        <MonoLabel className={colours.muted}>{tagline}</MonoLabel>
      </header>

      <div className="gap-gutter py-xl relative z-10 my-auto grid grid-cols-12 items-center">
        <div className="col-span-12">
          <DisplayHeading as="h3" size="giant" lines={[title]} />
        </div>

        {mockups.map((mockup, index) => (
          <div
            key={mockup.title}
            className={cn(
              "col-span-12",
              iconPlacement === "beside" && index === 2
                ? "md:col-span-3"
                : "md:col-span-4",
            )}
          >
            <Card theme={theme}>
              <header className="gap-sm flex items-center justify-between">
                <MonoLabel as="h4">{mockup.title}</MonoLabel>
                <Badge variant={mockup.badge.variant} theme={theme}>
                  {mockup.badge.label}
                </Badge>
              </header>
              <MockupContent body={mockup.body} muted={colours.muted} />
            </Card>
          </div>
        ))}

        <div
          aria-hidden="true"
          className={cn(
            "col-span-12 flex justify-end",
            iconPlacement === "beside" && "md:col-span-1",
          )}
        >
          <svg
            className={cn(
              "h-16 w-16",
              theme === "dark" ? "stroke-bone/70" : "stroke-ink/70",
            )}
            viewBox="0 0 64 64"
            fill="none"
            strokeWidth="1.5"
          >
            {icon}
          </svg>
        </div>
      </div>

      <footer
        className={cn(
          "gap-md pt-lg relative z-10 flex flex-wrap items-center justify-between border-t",
          colours.border,
        )}
      >
        <div className="gap-sm flex flex-wrap items-center">
          {stack.map((item) => (
            <Chip key={item} theme={theme}>
              {item}
            </Chip>
          ))}
        </div>
        <EditorialLink
          href={link.href}
          prefetch={link.prefetch}
          size="md"
          arrow="external"
          underline={theme}
        >
          {link.label}
        </EditorialLink>
      </footer>
    </article>
  );
}
