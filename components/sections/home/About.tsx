import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { StatusDot } from "@/components/ui/StatusDot";
import { about } from "@/data/site";
import { cn } from "@/lib/utils";

const rowClasses = "py-md border-ink/15 gap-sm grid grid-cols-3 border-b";
const termClasses = "text-mono-sm text-muted-light font-mono uppercase";
const valueClasses = "text-mono-sm text-ink col-span-2 font-mono uppercase";

export function About() {
  const [title, name] = about.headline;

  return (
    <Section theme="light" id="about">
      <div className="gap-gutter pb-xl border-ink/15 grid grid-cols-12 items-end border-b">
        <div className="col-span-12 lg:col-span-6">
          {/* `max-md:` because the desktop size keeps its own line height in the design. */}
          <h2 className="font-headline text-headline-about-mobile md:text-headline-about max-md:leading-none">
            <span className="block">{title}</span>
            <span className="block">{name}</span>
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Statement theme="light" lines={about.statement} />
        </div>
      </div>

      <div className="gap-gutter pt-xl grid grid-cols-12 items-start">
        <div className="col-span-12 lg:col-span-4">
          <p className="font-body text-body-md max-w-prose text-pretty">
            {about.bio.lead}
          </p>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <p className="font-body text-body-md text-muted-light max-w-prose text-pretty">
            {about.bio.followUp}
          </p>
        </div>

        <div className="gap-lg col-span-12 flex flex-col lg:col-span-4">
          <div className="border-ink/15 overflow-hidden rounded-md border">
            <Image
              {...about.portrait}
              alt={about.portrait.alt}
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="h-80 w-full object-cover"
            />
          </div>

          <dl className="border-ink/15 flex flex-col border-t">
            {about.details.map((detail) => (
              <div key={detail.term} className={rowClasses}>
                <dt className={termClasses}>{detail.term}</dt>
                <dd className={valueClasses}>{detail.value}</dd>
              </div>
            ))}
            <div className={rowClasses}>
              <dt className={termClasses}>{about.status.term}</dt>
              <dd
                className={cn(valueClasses, "gap-xs inline-flex items-center")}
              >
                <StatusDot />
                {about.status.value}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
