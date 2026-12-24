import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import type { CaseStudy } from "@/types/case-study";

type OutcomeProps = {
  content: CaseStudy["outcome"];
};

export function Outcome({ content }: OutcomeProps) {
  return (
    <Section theme="light" id="outcome" className="max-md:px-md max-md:py-xl">
      <div className="gap-gutter max-md:gap-x-0 max-md:gap-y-lg grid grid-cols-12 items-start">
        <div className="col-span-12 lg:col-span-4">
          <MonoLabel size="md" as="span" className="max-md:block">
            {content.label}
          </MonoLabel>
        </div>

        <div className="gap-xl max-md:gap-lg col-span-12 flex flex-col lg:col-span-8">
          <Statement theme="light" lines={content.statement} />

          <p className="text-body-md font-body text-muted-light max-w-prose text-pretty">
            {content.mobileBody ? (
              <>
                <span className="md:hidden">{content.mobileBody}</span>
                <span className="max-md:hidden">{content.body}</span>
              </>
            ) : (
              content.body
            )}
          </p>

          <dl className="gap-gutter pt-lg border-ink/15 max-md:gap-sm max-md:pt-md grid grid-cols-1 border-t xl:grid-cols-3">
            {content.facts.map((fact) => (
              <div
                key={fact.term}
                className="gap-xs border-ink/15 max-md:gap-sm max-md:py-xs flex flex-col max-md:flex-row max-md:items-center max-md:justify-between max-md:border-b max-md:last:border-b-0"
              >
                <MonoLabel as="dt" className="text-muted-light">
                  {fact.mobileTerm ? (
                    <>
                      <span className="md:hidden">{fact.mobileTerm}</span>
                      <span className="max-md:hidden">{fact.term}</span>
                    </>
                  ) : (
                    fact.term
                  )}
                </MonoLabel>
                <dd className="font-headline text-title-card text-ink max-md:font-mono max-md:text-mono-sm max-md:uppercase">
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
