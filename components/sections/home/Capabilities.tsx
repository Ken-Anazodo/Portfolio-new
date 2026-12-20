import { Card } from "@/components/ui/Card";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { capabilities } from "@/data/site";

export function Capabilities() {
  const [lead, followUp] = capabilities.headline;

  return (
    <Section
      theme="dark"
      id="capabilities"
      className="flex min-h-screen flex-col justify-between overflow-hidden"
    >
      <div className="gap-gutter grid grid-cols-12">
        <div className="col-span-12">
          <DisplayHeading
            size="section"
            lines={[lead, { text: followUp, className: "text-accent" }]}
          />
        </div>
      </div>

      <div className="py-lg relative">
        {/* Thread arc splitting into the two branches */}
        <svg
          aria-hidden="true"
          className="h-36 w-full"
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

        <div className="gap-gutter pt-md grid grid-cols-12">
          {capabilities.groups.map((group) => (
            <Card
              key={group.title}
              theme="dark"
              className="gap-md p-lg col-span-12 md:col-span-6"
            >
              <MonoLabel as="h3" size="md" className="text-accent">
                {group.title}
              </MonoLabel>
              <ul className="gap-sm text-mono-md text-bone flex flex-col font-mono uppercase">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border-bone/15 py-sm border-b last:border-b-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
