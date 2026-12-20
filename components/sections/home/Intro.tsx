import { Button } from "@/components/ui/Button";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { intro } from "@/data/site";

export function Intro() {
  return (
    <Section
      theme="dark"
      id="intro"
      className="border-bone/15 overflow-hidden border-t pb-0"
    >
      {/* Thread continuation */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 z-10 h-24 w-full -translate-x-1/2"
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
        <div className="col-span-12 lg:col-span-9">
          <Statement theme="dark" lines={intro.statement} />

          <div className="gap-lg pt-lg flex flex-wrap items-center">
            <Button href={intro.workLink.href}>
              {intro.workLink.label} <span aria-hidden="true">↓</span>
            </Button>
            <EditorialLink
              href={intro.cvLink.href}
              size="md"
              arrow="external"
              className="text-bone"
            >
              {intro.cvLink.label}
            </EditorialLink>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="gap-xs pt-xl pb-lg flex flex-col overflow-hidden select-none">
        <MonoLabel as="span" size="md" className="text-muted-dark">
          {intro.wordmark.eyebrow}
        </MonoLabel>
        {/* `max-md:` because the desktop size keeps its own leading and tracking. */}
        <p className="font-wordmark text-wordmark-lg-mobile md:text-wordmark-lg text-bone max-md:leading-none max-md:tracking-tight">
          {intro.wordmark.word}
        </p>
      </div>
    </Section>
  );
}
