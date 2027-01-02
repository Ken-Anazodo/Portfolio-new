import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { intro } from "@/data/site";
import { cn } from "@/lib/utils";

// Where each tile sits around the wordmark, in the order of the data.
const tilePositions = [
  "-top-8 left-[22%] md:left-[24%] xl:left-[28%]",
  "-top-20 left-1/2 md:-top-24 xl:left-[52%]",
  "-top-7 right-0 xl:-top-6 xl:right-[4%]",
];

export function Intro() {
  return (
    <Section
      theme="dark"
      id="intro"
      className="border-bone/15 px-md md:px-margin pt-xl md:pt-section overflow-hidden border-t pb-0"
    >
      {/* Thread continuation, mobile: a straight line */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 z-10 h-16 w-full -translate-x-1/2 md:hidden"
        viewBox="0 0 390 64"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          className="stroke-accent"
          strokeWidth="1.5"
          d="M 195 0 L 195 64"
        />
      </svg>

      {/* Thread continuation */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 z-10 hidden h-24 w-full -translate-x-1/2 md:block"
        viewBox="0 0 1440 96"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          className="stroke-accent"
          strokeWidth="1.5"
          d="M 720 0 C 720 40, 760 64, 720 96"
        />
      </svg>

      <div className="gap-gutter grid grid-cols-12">
        <div className="pt-md md:pt-0 col-span-12 lg:col-span-9">
          <Statement theme="dark" lines={intro.statement} />

          <div className="gap-md md:gap-lg pt-lg flex flex-wrap items-center">
            <Button href={intro.workLink.href}>
              {intro.workLink.label} <span aria-hidden="true">↓</span>
            </Button>
            <EditorialLink
              href={intro.cvLink.href}
              size="md"
              arrow="external"
              className="text-bone tap-area-mobile max-md:min-h-11"
            >
              {intro.cvLink.label}
            </EditorialLink>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="gap-xs xl:pt-xl pb-md md:pb-lg flex flex-col pt-20 select-none md:pt-24">
        <MonoLabel
          as="span"
          size="sm"
          className="md:text-mono-md text-muted-dark"
        >
          {intro.wordmark.eyebrow}
        </MonoLabel>
        <div className="relative inline-block self-start">
          {/* Shrinks below 390px so the word never clips. */}
          <p className="font-wordmark text-wordmark-lg-mobile md:text-wordmark-lg-tablet xl:text-wordmark-lg text-bone relative z-10 max-md:[font-size:min(var(--text-wordmark-lg-mobile),calc((100vw-2rem)/4.2))]">
            {intro.wordmark.word}
          </p>
          {intro.wordmark.tiles.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={96}
              height={96}
              className={cn(
                "pointer-events-none absolute z-20 h-16 w-16 object-contain md:h-24 md:w-24",
                tilePositions[index],
              )}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
