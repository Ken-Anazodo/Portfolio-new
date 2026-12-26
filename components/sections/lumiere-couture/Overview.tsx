import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/types/case-study";

type OverviewProps = {
  content: CaseStudy["overview"];
};

export function Overview({ content }: OverviewProps) {
  const [lead, followUp] = content.paragraphs;

  return (
    <Section theme="light" id="overview" className="max-md:px-md max-md:py-xl">
      <div className="gap-gutter max-md:gap-md grid grid-cols-12 items-start">
        <div className="col-span-12 lg:col-span-4">
          <MonoLabel size="md" as="span" className="max-md:block">
            {content.label}
          </MonoLabel>
        </div>

        <div className="gap-lg max-md:gap-md col-span-12 flex flex-col lg:col-span-8">
          <Statement theme="light" lines={content.statement} />

          {content.mobileParagraph && (
            <p className="text-body-md font-body text-ink text-pretty md:hidden">
              {content.mobileParagraph}
            </p>
          )}

          <div
            className={cn(
              "gap-gutter pt-md border-ink/15 grid grid-cols-1 border-t md:grid-cols-2",
              content.mobileParagraph && "max-md:hidden",
            )}
          >
            <p className="text-body-md font-body text-ink text-pretty">
              {lead}
            </p>
            <p className="text-body-md font-body text-muted-light text-pretty">
              {followUp}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
