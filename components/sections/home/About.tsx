import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { StatusDot } from "@/components/ui/StatusDot";
import { about } from "@/data/site";
import { cn } from "@/lib/utils";

const rowClasses =
  "py-sm md:py-md border-ink/15 gap-xs md:gap-sm flex flex-col md:grid md:grid-cols-3 border-b";
const termClasses = "text-mono-sm text-muted-light font-mono uppercase";
const valueClasses = "text-mono-sm text-ink md:col-span-2 font-mono uppercase";

export function About() {
  const [title, name] = about.headline;

  return (
    <Section
      theme="light"
      id="about"
      className="px-md md:px-margin py-xl md:py-section max-md:flex max-md:flex-col max-md:gap-lg"
    >
      {/* On mobile the wrappers dissolve, so the blocks follow the mobile order set by `order-*`. */}
      <div className="gap-gutter md:pb-xl border-ink/15 grid grid-cols-12 items-end max-md:contents md:border-b">
        <div className="col-span-12 lg:col-span-6">
          {/* Shrinks below 390px so the heading never clips. */}
          <h2 className="font-headline text-headline-about-mobile md:text-headline-about max-md:[font-size:min(var(--text-headline-about-mobile),calc((100vw-2rem)/4.2))]">
            <span className="block">{title}</span>
            <span className="block">{name}</span>
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Statement theme="light" lines={about.statement} />
        </div>
      </div>

      <div className="gap-gutter md:pt-xl grid grid-cols-12 items-start max-md:contents">
        <div className="gap-md md:gap-gutter flex flex-col max-md:order-2 md:col-span-12 lg:col-span-8 lg:grid lg:grid-cols-2">
          <p className="font-body text-body-md max-w-prose text-pretty">
            {about.bio.lead}
          </p>
          <p className="font-body text-body-md text-muted-light max-w-prose text-pretty">
            {about.bio.followUp}
          </p>
        </div>

        <div className="gap-lg flex flex-col max-md:contents md:col-span-12 lg:col-span-4">
          <div className="border-ink/15 overflow-hidden rounded-md border max-md:order-1">
            <Image
              {...about.portrait}
              alt={about.portrait.alt}
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="h-72 w-full object-cover md:h-auto xl:h-80"
            />
          </div>

          <dl className="border-ink/15 flex flex-col border-t max-md:order-3">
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
