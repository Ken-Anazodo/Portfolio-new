import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { workingTogether } from "@/data/site";

export function WorkingTogether() {
  const [lead, followUp] = workingTogether.headline;

  return (
    <Section
      theme="dark"
      id="working-together"
      className="border-bone/15 border-t"
    >
      <div className="gap-gutter pb-xl grid grid-cols-12">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-headline text-headline-md">
            <span className="block">{lead}</span>
            <span className="block">{followUp}</span>
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <Statement theme="dark" lines={workingTogether.statement} />
        </div>
      </div>

      <div className="gap-gutter grid grid-cols-1 items-stretch md:grid-cols-2">
        {workingTogether.principles.map(({ title: [first, second], body }) => (
          <Card
            key={first}
            as="article"
            theme="dark"
            className="gap-lg p-lg h-full justify-between"
          >
            <h3 className="font-headline text-title-card">
              <span className="block">{first}</span>
              <span className="block">{second}</span>
            </h3>
            <p className="font-body text-body-md text-muted-dark text-pretty">
              {body}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
