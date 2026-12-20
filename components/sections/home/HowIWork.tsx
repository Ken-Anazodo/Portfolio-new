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
      className="flex min-h-screen items-center"
    >
      <div className="gap-gutter grid w-full grid-cols-12 items-center">
        <div className="col-span-12 lg:col-span-6">
          <DisplayHeading size="section" lines={howIWork.headline} />
        </div>

        <div className="gap-lg col-span-12 flex flex-col lg:col-span-6">
          <Card theme="light" className="p-lg relative gap-0">
            {/* Thread connecting the three layers */}
            <svg
              aria-hidden="true"
              className="h-56 w-full"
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

            <ul className="gap-md border-ink/15 pt-md grid grid-cols-3 border-t">
              {howIWork.layers.map((layer) => (
                <li key={layer.name} className="gap-xs flex flex-col">
                  <MonoLabel
                    as="span"
                    size="md"
                    className="gap-xs inline-flex items-center"
                  >
                    <StatusDot />
                    {layer.name}
                  </MonoLabel>
                  <span className="font-body text-body-md text-muted-light">
                    {layer.detail}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <MonoLabel size="md" className="text-muted-light">
            {howIWork.summary}
          </MonoLabel>
        </div>
      </div>
    </Section>
  );
}
