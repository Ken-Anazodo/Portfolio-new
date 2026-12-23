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
    <Section theme="light" id="process">
      <div className="gap-gutter pb-xl grid grid-cols-12">
        <div className="col-span-12 lg:col-span-6">
          <DisplayHeading
            size="section"
            lines={content.headline}
            // Below 768px the 56px size is wider than the 40px-margin column
            // ("EXPERIENCE." at 375px), so it shrinks to fit.
            className="text-ink max-md:[font-size:min(var(--text-display-section-mobile),calc((100vw-5rem)/6.4))]"
          />
        </div>

        <div className="gap-sm col-span-12 flex flex-col justify-end lg:col-span-6">
          <MonoLabel as="span">{content.label}</MonoLabel>
          <p className="text-body-md font-body text-muted-light max-w-prose text-pretty">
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
