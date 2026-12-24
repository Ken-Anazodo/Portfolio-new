import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { Section } from "@/components/ui/Section";
import type { CaseStudy } from "@/types/case-study";

type ProcessProps = {
  content: CaseStudy["process"];
};

export function Process({ content }: ProcessProps) {
  return (
    <Section
      theme="light"
      id="process"
      className="max-md:px-md max-md:py-xl max-md:gap-lg max-md:flex max-md:flex-col"
    >
      <div className="gap-gutter pb-xl max-md:gap-xs max-md:pb-0 grid grid-cols-12">
        <div className="col-span-12 max-md:order-2 lg:col-span-6">
          <DisplayHeading
            size="section"
            lines={content.headline}
            // Below 390px the 56px size is wider than the 16px-margin column
            // ("EXPERIENCE." at 375px), so it shrinks to fit.
            className="text-ink max-md:[font-size:min(var(--text-display-section-mobile),calc((100vw-2rem)/6.3))]"
          />
        </div>

        <div className="gap-sm col-span-12 flex flex-col justify-end max-md:order-1 lg:col-span-6">
          <MonoLabel as="span" className="max-md:text-muted-light">
            {content.label}
          </MonoLabel>
          <p className="text-body-md font-body text-muted-light max-w-prose text-pretty max-md:hidden">
            {content.intro}
          </p>
        </div>
      </div>

      <ProcessSteps
        theme="light"
        steps={content.steps}
        aria-label={content.label}
      />
    </Section>
  );
}
