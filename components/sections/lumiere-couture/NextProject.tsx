import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import type { CaseStudy } from "@/types/case-study";

type NextProjectProps = {
  content: CaseStudy["next"];
};

export function NextProject({ content }: NextProjectProps) {
  return (
    <Section
      theme="dark"
      id="next-project"
      className="border-bone/15 max-md:px-md max-md:py-xl border-t"
    >
      <SmartLink
        href={content.href}
        className="group gap-lg max-md:gap-md flex flex-col"
      >
        {/* Phones: label, title, then summary, as stacked rows. */}
        <div className="gap-md flex items-center justify-between max-md:contents">
          <MonoLabel size="md" as="span" className="text-accent max-md:order-1">
            {content.label}
          </MonoLabel>
          <MonoLabel as="span" className="text-muted-dark max-md:order-3">
            {content.summary}
          </MonoLabel>
        </div>

        <DisplayHeading
          size="giant"
          lines={[content.title]}
          // Phones: the export sizes the title with clamp(44px, 13.2vw, 54px),
          // centred, so "PLATEAUMED" (6.34em wide) stays on one line.
          className="text-bone max-md:[font-size:clamp(44px,13.2vw,54px)] max-md:order-2 max-md:text-center max-md:tracking-[-0.085em] duration-link-wipe group-hover:text-accent transition-colors md:break-normal md:text-[clamp(88px,13.2vw,194px)] md:tracking-[-0.085em] xl:text-[clamp(88px,13.2vw,194px)] xl:tracking-[-0.085em] motion-reduce:transition-none"
        />
      </SmartLink>
    </Section>
  );
}
