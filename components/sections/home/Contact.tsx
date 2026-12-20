import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { contact } from "@/data/site";

export function Contact() {
  return (
    <Section
      theme="accent"
      id="contact"
      className="pt-section pb-lg overflow-hidden"
    >
      {/* Thread that ends in a loose knot with an arrow node */}
      <svg
        aria-hidden="true"
        className="stroke-bone/75 pointer-events-none absolute top-0 right-16 h-72 w-72"
        viewBox="0 0 280 280"
        fill="none"
        strokeWidth="1.5"
      >
        <path d="M 140 0 C 140 60, 210 90, 170 140 C 130 190, 70 130, 120 96 C 170 62, 220 160, 150 205 C 105 232, 155 245, 195 230" />
        <path d="M 186 222 L 198 230 L 188 242" />
      </svg>

      <div className="gap-xl relative z-10 flex flex-col">
        <Statement
          theme="accent"
          lines={contact.statement}
          className="max-w-2xl"
        />

        {/* `max-md:` because the desktop size keeps its own line height and spacing in the design. */}
        <h2 className="font-wordmark text-wordmark-lg-mobile md:text-wordmark-lg text-bone max-md:leading-none max-md:tracking-tight">
          {contact.headline}
        </h2>

        <div className="gap-lg flex flex-wrap items-center">
          {/* The accent focus outline is too faint on the orange background. */}
          <Button
            href={contact.emailLink.href}
            variant="bone"
            className="focus-visible:outline-light-on-primary"
          >
            {contact.emailLink.label}
          </Button>

          <MonoLabel>{contact.replyNote}</MonoLabel>
        </div>

        <Footer />
      </div>
    </Section>
  );
}
