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
  "h-4 md:h-6 bg-ink/20",
  "h-8 md:h-10 bg-ink/40",
  "h-6 md:h-8 bg-ink/30",
  "h-10 md:h-14 bg-accent",
  "h-8 md:h-11 bg-ink",
];

function MockupContent({ body, muted }: { body: MockupBody; muted: string }) {
  if (body.kind === "chart") {
    return (
      <div
        aria-hidden="true"
        className="gap-sm pt-xs md:pt-sm flex h-10 items-end md:h-14"
      >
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
        body.kind === "text" &&
          body.balanceOnTablet &&
          "md:max-xl:text-balance",
        muted,
      )}
    >
      {body.text}
    </p>
  );
}

function ProjectIcon({
  theme,
  className,
  children,
}: {
  theme: Project["theme"];
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        theme === "dark" ? "stroke-bone/70" : "stroke-ink/70",
        className,
      )}
      viewBox="0 0 64 64"
      fill="none"
      strokeWidth="1.5"
    >
      {children}
    </svg>
  );
}

export function ProjectCard({
  theme,
  category,
  tagline,
  title,
  fitTitle,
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
        "px-md md:px-margin py-xl md:py-section gap-lg relative flex min-h-screen flex-col justify-between overflow-hidden border-t md:gap-0",
        colours.surface,
        colours.text,
        colours.border,
        className,
      )}
    >
      {/* Thread, mobile: a straight line down the middle */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full md:hidden"
        viewBox="0 0 390 844"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          className="stroke-accent/70"
          strokeWidth="1.5"
          d="M 195 0 L 195 844"
        />
        <circle cx="195" cy="422" r="4" className="fill-accent" />
      </svg>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <path className="stroke-accent/70" strokeWidth="1.5" d={thread.path} />
        <circle
          cx={thread.node.x}
          cy={thread.node.y}
          r="5"
          className="fill-accent"
        />
      </svg>

      <header className="gap-xs md:gap-md pt-md md:pt-lg relative z-10 flex flex-col items-start md:flex-row md:flex-wrap md:items-center md:justify-between">
        <MonoLabel as="span" size="md" className={colours.label}>
          {category}
        </MonoLabel>
        <MonoLabel className={colours.muted}>{tagline}</MonoLabel>
      </header>

      <div className="gap-md md:gap-gutter md:py-xl relative z-10 my-auto flex flex-col md:grid md:grid-cols-12 md:items-center">
        <div className="md:col-span-12">
          <DisplayHeading
            as="h3"
            size="giant"
            lines={[title]}
            className={
              fitTitle
                ? "md:break-normal md:text-[clamp(88px,12.5vw,184px)] md:tracking-[-0.085em] xl:text-[clamp(88px,12.5vw,184px)] xl:tracking-[-0.085em]"
                : undefined
            }
          />
        </div>

        {mockups.map((mockup, index) => (
          <div
            key={mockup.title}
            className={cn(
              "md:col-span-4",
              mockup.hideOnMobile && "max-md:hidden",
              iconPlacement === "beside" && index === 2 && "xl:col-span-3",
            )}
          >
            <Card theme={theme} className="gap-xs md:gap-sm">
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

        {/* Desktop: the icon sits with the mockups; tablet gives it its own row. On mobile it moves to the footer. */}
        <div
          aria-hidden="true"
          className={cn(
            "hidden justify-end md:col-span-12 md:flex",
            iconPlacement === "beside" && "xl:col-span-1",
          )}
        >
          <ProjectIcon theme={theme} className="h-16 w-16">
            {icon}
          </ProjectIcon>
        </div>
      </div>

      <footer
        className={cn(
          "gap-md pt-md md:pt-lg relative z-10 flex flex-col border-t md:flex-row md:flex-wrap md:items-center md:justify-between",
          colours.border,
        )}
      >
        <div className="gap-sm flex items-center justify-between md:contents">
          <div className="gap-xs md:gap-sm flex flex-wrap items-center">
            {stack.map((item) => (
              <Chip key={item} theme={theme} className="px-sm md:px-md">
                {item}
              </Chip>
            ))}
          </div>
          <ProjectIcon theme={theme} className="h-10 w-10 shrink-0 md:hidden">
            {icon}
          </ProjectIcon>
        </div>
        <EditorialLink
          href={link.href}
          prefetch={link.prefetch}
          size="md"
          arrow="external"
          underline={theme}
          className="self-end tap-area-mobile md:self-auto"
        >
          {link.label}
        </EditorialLink>
      </footer>
    </article>
  );
}
