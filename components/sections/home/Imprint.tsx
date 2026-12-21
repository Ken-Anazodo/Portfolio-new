import { DisplayHeading } from "@/components/ui/DisplayHeading";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { imprint } from "@/data/site";

export function Imprint() {
  return (
    <Section
      theme="light"
      id="imprint"
      className="px-md md:px-margin py-xl md:py-section overflow-hidden"
    >
      <div className="gap-x-gutter gap-y-lg md:gap-gutter grid grid-cols-12 items-center">
        <div className="gap-lg col-span-12 flex flex-col lg:col-span-7">
          <DisplayHeading size="section" lines={imprint.headline} />

          <p className="font-body text-body-md text-muted-light max-w-prose text-pretty">
            {imprint.body}
          </p>

          <div className="md:pt-md gap-xs flex flex-col">
            <p className="font-display text-headline-md uppercase">
              {imprint.signature.name}
            </p>
            <MonoLabel className="text-muted-light">
              {imprint.signature.role}
            </MonoLabel>
          </div>
        </div>

        {/* Thread that draws a fingerprint, then drops down */}
        <div
          aria-hidden="true"
          className="col-span-12 flex justify-center lg:col-span-5 lg:justify-end"
        >
          <svg
            className="stroke-accent h-64 w-56 md:h-96 md:w-80"
            viewBox="0 0 320 400"
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M 160 0 L 160 54" />
            <path d="M 100 170 C 100 110, 220 110, 220 170 C 220 220, 195 250, 160 250" />
            <path d="M 124 170 C 124 134, 196 134, 196 170 C 196 204, 180 222, 152 222" />
            <path d="M 146 170 C 146 154, 174 154, 174 170 C 174 190, 160 202, 160 278 C 160 330, 160 365, 160 400" />
            <path d="M 76 175 C 76 82, 244 82, 244 175 C 244 242, 206 276, 176 286" />
          </svg>
        </div>
      </div>
    </Section>
  );
}
