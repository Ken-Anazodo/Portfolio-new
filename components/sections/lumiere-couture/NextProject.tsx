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
    <Section theme="dark" id="next-project" className="border-bone/15 border-t">
      <SmartLink href={content.href} className="group gap-lg flex flex-col">
        <div className="gap-md flex items-center justify-between">
          <MonoLabel size="md" as="span" className="text-accent">
            {content.label}
          </MonoLabel>
          <MonoLabel as="span" className="text-muted-dark">
            {content.summary}
          </MonoLabel>
        </div>

        <DisplayHeading
          size="giant"
          lines={[content.title]}
          className="text-bone duration-link-wipe group-hover:text-accent transition-colors md:break-normal md:text-[clamp(88px,13.2vw,194px)] md:tracking-[-0.085em] xl:text-[clamp(88px,13.2vw,194px)] xl:tracking-[-0.085em] motion-reduce:transition-none"
        />
      </SmartLink>
    </Section>
  );
}
