import Image from "next/image";

import { Chip } from "@/components/ui/Chip";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { SnapshotCard } from "@/components/ui/SnapshotCard";
import { themeClasses } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

export type ProjectArt = {
  /** 3D artwork floating over the title, and where it sits along it. */
  art: { src: string; position: string };
  /** Width and tilt (from 768px) of each snapshot card, left to right. */
  cards: readonly [string, string, string];
  /** Thread path and node in a 1440×900 viewBox. */
  thread: { path: string; node: { x: number; y: number } };
};

type ProjectCardProps = Omit<Project, "id"> &
  ProjectArt & { className?: string };

// How the three cards overlap: stacked on mobile, in a row from 1024px.
const cardPositions = [
  "-rotate-1 z-10 lg:-mr-2",
  "rotate-[1.5deg] z-20 max-md:-mt-2 lg:-translate-y-3",
  "-rotate-1 z-10 max-md:-mt-2 lg:-ml-2 lg:translate-y-2",
];

export function ProjectCard({
  theme,
  category,
  tagline,
  title,
  fitTitle,
  snapshots,
  stack,
  link,
  art,
  cards,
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
        <div className="relative md:col-span-12">
          <DisplayHeading
            as="h3"
            size="giant"
            lines={[title]}
            className={cn(
              "relative z-10",
              fitTitle &&
                "max-md:[font-size:clamp(44px,13.2vw,54px)] max-md:leading-[0.84] max-md:tracking-[-0.085em] md:break-normal md:text-[clamp(88px,12.5vw,184px)] md:tracking-[-0.085em] xl:text-[clamp(88px,12.5vw,184px)] xl:tracking-[-0.085em]",
            )}
          />
          <Image
            src={art.src}
            alt=""
            width={160}
            height={160}
            className={cn(
              "pointer-events-none absolute -top-6 z-20 h-24 w-24 -translate-x-1/2 object-contain md:-top-8 md:h-32 md:w-32 xl:h-40 xl:w-40",
              art.position,
            )}
          />
        </div>

        <div className="py-sm max-md:py-xs md:gap-md flex flex-col items-center md:col-span-12 md:flex-row md:flex-wrap md:justify-center lg:flex-nowrap lg:gap-0">
          {snapshots.map((snapshot, index) => (
            <SnapshotCard
              key={snapshot.title}
              theme={theme}
              {...snapshot}
              className={cn(cardPositions[index], cards[index])}
            />
          ))}
        </div>
      </div>

      <footer
        className={cn(
          "gap-md pt-md md:pt-lg relative z-10 flex flex-col border-t md:flex-row md:flex-wrap md:items-center md:justify-between",
          colours.border,
        )}
      >
        <div className="gap-xs md:gap-sm flex flex-wrap items-center">
          {stack.map((item) => (
            <Chip key={item} theme={theme} className="px-sm md:px-md">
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
          className="self-end tap-area-mobile md:self-auto"
        >
          {link.label}
        </EditorialLink>
      </footer>
    </article>
  );
}
