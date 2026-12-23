import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import { contact } from "@/data/site";

type ContactProps = {
  /** Where the footer's "Back to top" goes; defaults to the home hero. */
  backToTopHref?: string;
};

export function Contact({ backToTopHref }: ContactProps) {
  return (
    <Section
      theme="accent"
      id="contact"
      className="px-md md:px-margin pt-xl md:pt-section pb-24 md:pb-lg overflow-hidden"
    >
      {/* Thread that ends in a loose knot with an arrow node */}
      <svg
        aria-hidden="true"
        className="stroke-bone/75 pointer-events-none absolute top-0 right-16 hidden h-72 w-72 md:block"
        viewBox="0 0 280 280"
        fill="none"
        strokeWidth="1.5"
      >
        <path d="M 140 0 C 140 60, 210 90, 170 140 C 130 190, 70 130, 120 96 C 170 62, 220 160, 150 205 C 105 232, 155 245, 195 230" />
        <path d="M 186 222 L 198 230 L 188 242" />
      </svg>

      <div className="gap-lg md:gap-xl relative z-10 flex flex-col">
        <Statement
          theme="accent"
          lines={contact.statement}
          className="max-w-2xl"
        />

        <h2 className="font-wordmark text-wordmark-lg-mobile md:text-wordmark-lg-tablet xl:text-wordmark-lg text-bone">
          {contact.headline}
        </h2>

        <div className="gap-md md:gap-lg flex flex-col items-start md:flex-row md:flex-wrap md:items-center">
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

        <Footer backToTopHref={backToTopHref} />
      </div>
    </Section>
  );
}
