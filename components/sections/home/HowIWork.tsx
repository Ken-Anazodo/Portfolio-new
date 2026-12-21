import { Card } from "@/components/ui/Card";
import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { StatusDot } from "@/components/ui/StatusDot";
import { howIWork } from "@/data/site";

export function HowIWork() {
  return (
    <Section
      theme="light"
      id="how-i-work"
      className="px-md md:px-margin py-xl md:py-section flex min-h-screen items-stretch md:items-center"
    >
      <div className="gap-lg md:gap-gutter flex w-full flex-1 flex-col justify-between md:grid md:grid-cols-12 md:items-center">
        <div className="md:col-span-12 lg:col-span-6">
          <DisplayHeading size="section" lines={howIWork.headline} />
        </div>

        {/* On mobile the card and summary join the section column, so the three blocks spread top, middle and bottom. */}
        <div className="gap-lg flex flex-col max-md:contents md:col-span-12 lg:col-span-6">
          <Card
            theme="light"
            className="p-md md:p-lg relative max-md:gap-md md:gap-0"
          >
            {/* Thread connecting the three layers */}
            <svg
              aria-hidden="true"
              className="hidden h-56 w-full md:block"
              viewBox="0 0 520 220"
              fill="none"
            >
              <path
                className="stroke-accent"
                strokeWidth="1.5"
                d="M 80 0 C 80 60, 40 110, 96 110 L 260 110 C 310 110, 310 48, 260 48 C 210 48, 210 170, 260 170 L 424 170 C 470 170, 440 205, 440 220"
              />
              <circle
                cx="96"
                cy="110"
                r="7"
                className="fill-light-surface stroke-accent"
                strokeWidth="2"
              />
              <circle cx="260" cy="110" r="7" className="fill-accent" />
              <circle
                cx="424"
                cy="170"
                r="7"
                className="fill-light-surface stroke-accent"
                strokeWidth="2"
              />
            </svg>

            <div className="gap-md flex items-start md:block">
              {/* Thread connecting the three layers, mobile */}
              <div
                aria-hidden="true"
                className="pt-xs flex flex-col items-center md:hidden"
              >
                <span className="border-accent bg-light-surface h-3 w-3 rounded-full border-2" />
                <span className="bg-accent h-12 w-px" />
                <span className="bg-accent h-3 w-3 rounded-full" />
                <span className="bg-accent h-12 w-px" />
                <span className="border-accent bg-light-surface h-3 w-3 rounded-full border-2" />
              </div>

              <ul className="gap-md border-ink/15 md:pt-md flex w-full flex-col md:grid md:grid-cols-3 md:border-t">
                {howIWork.layers.map((layer) => (
                  <li key={layer.name} className="gap-xs flex flex-col">
                    <MonoLabel
                      as="span"
                      size="md"
                      className="gap-xs inline-flex items-center"
                    >
                      <StatusDot className="max-md:hidden" />
                      {layer.name}
                    </MonoLabel>
                    <span className="font-body text-body-md text-muted-light">
                      {layer.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <MonoLabel size="sm" className="md:text-mono-md text-muted-light">
            {howIWork.summary}
          </MonoLabel>
        </div>
      </div>
    </Section>
  );
}
