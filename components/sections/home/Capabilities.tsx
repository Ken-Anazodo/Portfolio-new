import { Fragment } from "react";

import { Card } from "@/components/ui/Card";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { StatusDot } from "@/components/ui/StatusDot";
import { capabilities } from "@/data/site";

export function Capabilities() {
  const [lead, followUp] = capabilities.headline;

  return (
    <Section
      theme="dark"
      id="capabilities"
      className="px-md md:px-margin py-xl md:py-section flex min-h-screen flex-col justify-between gap-lg overflow-hidden md:gap-0"
    >
      <div className="gap-gutter grid grid-cols-12">
        <div className="col-span-12">
          <DisplayHeading
            size="section"
            lines={[lead, { text: followUp, className: "text-accent" }]}
          />
        </div>
      </div>

      <div className="md:py-lg relative">
        {/* Thread arc splitting into the two branches */}
        <svg
          aria-hidden="true"
          className="hidden h-36 w-full md:block"
          viewBox="0 0 1200 140"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            className="stroke-accent"
            strokeWidth="1.5"
            d="M 600 0 L 600 40"
          />
          <path
            className="stroke-accent"
            strokeWidth="1.5"
            d="M 280 132 A 320 92 0 0 1 920 132"
          />
          <circle cx="600" cy="40" r="5" className="fill-accent" />
          <circle
            cx="280"
            cy="132"
            r="5"
            className="fill-dark-surface stroke-accent"
            strokeWidth="2"
          />
          <circle
            cx="920"
            cy="132"
            r="5"
            className="fill-dark-surface stroke-accent"
            strokeWidth="2"
          />
        </svg>

        <div className="gap-md md:gap-gutter md:pt-md flex flex-col md:grid md:grid-cols-12">
          {capabilities.groups.map((group, index) => (
            <Fragment key={group.title}>
              {/* Mobile: a short thread links the two stacked cards. */}
              {index > 0 && (
                <div
                  aria-hidden="true"
                  className="flex justify-center md:hidden"
                >
                  <span className="bg-accent h-6 w-px" />
                </div>
              )}
              <Card
                theme="dark"
                className="gap-sm md:gap-md p-md md:p-lg md:col-span-6"
              >
                <div className="gap-sm flex items-center">
                  <StatusDot className="h-2.5 w-2.5 md:hidden" />
                  <MonoLabel as="h3" size="md" className="text-accent">
                    {group.title}
                  </MonoLabel>
                </div>
                <ul className="gap-xs md:gap-sm text-mono-sm md:text-mono-md text-bone flex flex-col font-mono uppercase">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border-bone/15 py-xs md:py-sm border-b last:border-b-0"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            </Fragment>
          ))}
        </div>
      </div>
    </Section>
  );
}
