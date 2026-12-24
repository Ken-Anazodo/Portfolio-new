import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/types/case-study";

type HeroProps = {
  content: CaseStudy["hero"];
};

export function Hero({ content }: HeroProps) {
  return (
    <Section
      theme="dark"
      id="hero"
      className="px-margin pt-section pb-lg max-md:px-md max-md:gap-lg max-md:pt-24 max-md:pb-xl flex min-h-screen flex-col justify-between overflow-hidden"
    >
      {/* Phones: a straight thread down the middle */}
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

      {/* Thread from the top left to the bottom centre */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full max-md:hidden"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <circle cx="56" cy="112" r="5" className="fill-accent" />
        <path
          className="stroke-accent"
          strokeWidth="1.5"
          d="M 56 112 C 260 120, 480 240, 620 420 C 760 600, 680 760, 720 890"
        />
        <circle
          cx="720"
          cy="890"
          r="5"
          className="fill-dark-surface stroke-accent"
          strokeWidth="1.5"
        />
      </svg>

      <div className="gap-md pt-md max-md:gap-sm max-md:pt-0 relative z-20 flex flex-col">
        <div className="gap-md flex flex-wrap items-center justify-between">
          <MonoLabel size="md" as="span" className="text-accent">
            {content.label}
          </MonoLabel>
          <MonoLabel className="text-muted-dark max-md:hidden">
            {content.summary}
          </MonoLabel>
        </div>

        <DisplayHeading
          as="h1"
          size="giant"
          lines={[content.title]}
          className="text-bone md:text-left"
        />
      </div>

      <div className="gap-gutter py-lg max-md:gap-sm max-md:py-0 relative z-20 grid grid-cols-12 items-stretch">
        {content.highlights.map((highlight) => (
          <div
            key={highlight.title}
            className={cn(
              "col-span-12 xl:col-span-4",
              highlight.hideOnMobile && "max-md:hidden",
            )}
          >
            <Card
              as="article"
              theme="dark"
              className="max-md:gap-xs h-full justify-between"
            >
              <header className="gap-sm flex items-center justify-between">
                <MonoLabel as="h2" className="text-bone">
                  {highlight.title}
                </MonoLabel>
                <Badge variant={highlight.badge.variant}>
                  {highlight.badge.label}
                </Badge>
              </header>
              <p className="text-body-md font-body text-muted-dark">
                {highlight.mobileBody ? (
                  <>
                    <span className="md:hidden">{highlight.mobileBody}</span>
                    <span className="max-md:hidden">{highlight.body}</span>
                  </>
                ) : (
                  highlight.body
                )}
              </p>
            </Card>
          </div>
        ))}
      </div>

      <dl className="gap-gutter pt-lg border-bone/15 max-md:gap-md max-md:pt-md relative z-20 grid grid-cols-2 border-t xl:grid-cols-4">
        {content.meta.map((item) => (
          <div key={item.term} className="gap-xs flex flex-col">
            <MonoLabel as="dt" className="text-muted-dark">
              {item.term}
            </MonoLabel>
            <MonoLabel
              size="md"
              as="dd"
              className="text-bone max-md:text-mono-sm"
            >
              {item.value}
            </MonoLabel>
          </div>
        ))}
      </dl>
    </Section>
  );
}
