import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import type { CaseStudy } from "@/types/case-study";

type OutcomeProps = {
  content: CaseStudy["outcome"];
};

export function Outcome({ content }: OutcomeProps) {
  return (
    <Section theme="light" id="outcome">
      <div className="gap-gutter grid grid-cols-12 items-start">
        <div className="col-span-12 lg:col-span-4">
          <MonoLabel size="md" as="span">
            {content.label}
          </MonoLabel>
        </div>

        <div className="gap-xl col-span-12 flex flex-col lg:col-span-8">
          <Statement theme="light" lines={content.statement} />

          <p className="text-body-md font-body text-muted-light max-w-prose text-pretty">
            {content.body}
          </p>

          <dl className="gap-gutter pt-lg border-ink/15 grid grid-cols-1 border-t xl:grid-cols-3">
            {content.facts.map((fact) => (
              <div key={fact.term} className="gap-xs flex flex-col">
                <MonoLabel as="dt" className="text-muted-light">
                  {fact.term}
                </MonoLabel>
                <dd className="font-headline text-title-card text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
