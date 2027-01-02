import Image from "next/image";

import { MonoLabel } from "@/components/ui/MonoLabel";
import { Section } from "@/components/ui/Section";
import { reviews } from "@/data/site";

const stars = [1, 2, 3, 4, 5];

export function Reviews() {
  return (
    <Section
      theme="dark"
      id="reviews"
      className="border-bone/15 px-md md:px-margin py-xl md:py-section gap-lg flex flex-col border-t md:gap-0"
    >
      <div className="gap-sm md:gap-md md:pb-xl flex flex-col">
        <MonoLabel as="span" size="md" className="text-accent">
          {reviews.label}
        </MonoLabel>
        <h2 className="font-headline text-headline-md">{reviews.heading}</h2>
      </div>

      <div className="gap-lg md:gap-section flex flex-col">
        {reviews.items.map(({ quote: [lead, rest], name, role, image }) => (
          <article
            key={lead}
            className="border-bone/15 gap-md pt-md md:gap-gutter md:pt-lg flex flex-col border-t md:grid md:grid-cols-12 md:items-center"
          >
            <div className="gap-md md:gap-lg flex flex-col md:col-span-8">
              <div
                role="img"
                aria-label={reviews.ratingLabel}
                className="gap-xs text-accent text-mono-md flex items-center font-mono"
              >
                {stars.map((star) => (
                  <span key={star}>★</span>
                ))}
              </div>
              <blockquote className="font-statement text-statement-lg-mobile md:text-statement-lg text-pretty">
                <span>{lead}</span>{" "}
                <span className="text-bone/60">{rest}</span>
              </blockquote>
              <div className="gap-xs flex flex-col">
                <span className="font-headline text-title-card">{name}</span>
                <MonoLabel as="span" className="text-muted-dark">
                  {role}
                </MonoLabel>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="border-bone/15 bg-dark-surface-container overflow-hidden rounded-md border">
                <div className="relative h-44 md:h-48 xl:h-56">
                  {image && (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
