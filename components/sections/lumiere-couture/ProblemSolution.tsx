import { Card } from "@/components/ui/Card";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import type { CaseStudy } from "@/types/case-study";

type ProblemSolutionProps = {
  content: CaseStudy["challenge"];
};

export function ProblemSolution({ content }: ProblemSolutionProps) {
  return (
    <Section theme="dark" id="challenge" className="border-bone/15 border-t">
      <div className="gap-gutter pb-xl grid grid-cols-12">
        <div className="col-span-12 lg:col-span-4">
          <MonoLabel size="md" as="span" className="text-accent">
            {content.label}
          </MonoLabel>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <Statement theme="dark" lines={content.statement} />
        </div>
      </div>

      <div className="gap-gutter pt-lg border-bone/15 grid grid-cols-1 border-t xl:grid-cols-2">
        {content.cards.map((card) => (
          <Card
            key={card.label}
            as="article"
            theme="dark"
            className="p-lg gap-md"
          >
            <MonoLabel as="span" className="text-accent">
              {card.label}
            </MonoLabel>
            <h2 className="font-headline text-title-card text-bone">
              {card.title}
            </h2>
            <p className="text-body-md font-body text-muted-dark text-pretty">
              {card.body}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
