import Image from "next/image";

import { HeroTile } from "@/components/sections/home/HeroTile";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { hero } from "@/data/site";

export function Hero() {
  return (
    <Section
      theme="dark"
      id="hero"
      className="px-md md:px-margin pt-24 md:pt-section pb-xl md:pb-lg flex min-h-screen flex-col justify-between overflow-hidden"
    >
      {/* Thread, mobile: a simpler path with fewer loops */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full md:hidden"
        viewBox="0 0 390 844"
        fill="none"
        preserveAspectRatio="none"
      >
        <circle cx="24" cy="92" r="4" className="fill-accent" />
        <path
          className="stroke-accent"
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M 24 92 C 120 110, 290 190, 195 360 C 110 510, 250 670, 195 836"
        />
        <circle
          cx="195"
          cy="836"
          r="4"
          className="fill-dark-surface stroke-accent"
          strokeWidth="1.5"
        />
      </svg>

      {/* Living thread */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <circle cx="56" cy="112" r="5" className="fill-accent" />
        <path
          className="thread-path stroke-accent"
          strokeWidth="1.5"
          strokeLinecap="round"
          pathLength="1"
          d="M 56 112 C 180 120, 420 60, 560 190 C 700 320, 260 420, 380 560 C 500 700, 960 520, 860 740 C 810 830, 720 860, 720 888"
        />
        <circle
          cx="720"
          cy="888"
          r="5"
          className="fill-dark-surface stroke-accent"
          strokeWidth="1.5"
        />
      </svg>

      <div className="gap-x-gutter gap-y-lg md:gap-gutter md:pt-lg relative z-20 my-auto grid grid-cols-12 items-center">
        <div className="col-span-12 lg:col-span-9">
          <DisplayHeading as="h1" size="hero" lines={hero.headline} />
        </div>

        <div className="col-span-12 flex justify-end md:justify-center lg:col-span-3 lg:justify-end">
          <HeroTile className="border-bone/15 bg-dark-surface-container h-36 w-36 md:h-60 md:w-60 overflow-hidden rounded-lg border">
            <Image
              src={hero.tile.src}
              alt={hero.tile.alt}
              width={240}
              height={240}
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </HeroTile>
        </div>
      </div>

      <div className="gap-x-gutter gap-y-md md:gap-gutter border-bone/15 pt-md md:pt-lg relative z-20 grid grid-cols-12 items-end border-t">
        <MonoLabel className="text-muted-dark col-span-12 max-w-xl md:col-span-7">
          {hero.intro}
        </MonoLabel>
        <div className="col-span-12 flex md:col-span-5 md:justify-end">
          <EditorialLink
            href={hero.scrollLink.href}
            arrow="down"
            className="max-md:min-h-11"
          >
            {hero.scrollLink.label}
          </EditorialLink>
        </div>
      </div>
    </Section>
  );
}
