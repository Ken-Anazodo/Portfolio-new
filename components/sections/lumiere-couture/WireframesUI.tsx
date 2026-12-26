import Image from "next/image";

import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Chip } from "@/components/ui/Chip";
import { FigureCaption } from "@/components/ui/FigureCaption";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Section } from "@/components/ui/Section";
import { Statement } from "@/components/ui/Statement";
import type {
  CaseStudy,
  CaseStudyImage,
  WireframeSketch,
} from "@/types/case-study";

type WireframesUIProps = {
  content: CaseStudy["design"];
};

// Sizes match the columns at 1280px and up. From 768px to 1279px the screens
// sit in two columns (three for the first phone row) inside the 40px page
// margin; on phones the image sits inside the 16px page margin and the frame's
// padding.
const desktopSizes =
  "(max-width: 767px) calc(100vw - 3.5rem), (min-width: 1280px) 668px, calc(50vw - 3.25rem)";
const showcaseSizes =
  "(max-width: 767px) calc(100vw - 4.5rem), (min-width: 1280px) 604px, calc(50vw - 7.4rem)";
const phoneTrioSizes =
  "(max-width: 767px) calc(100vw - 3.5rem), (min-width: 1280px) 394px, calc(33.34vw - 5.4rem)";
const phonePairSizes =
  "(max-width: 767px) calc(100vw - 3.5rem), (min-width: 1280px) 394px, calc(50vw - 5.6rem)";

const sketchBox = "border-bone/15 bg-dark-surface-container rounded-sm border";

function Sketch({ sketch }: { sketch: WireframeSketch }) {
  switch (sketch.kind) {
    case "label":
      return (
        <div className={`${sketchBox} flex h-16 items-center justify-center`}>
          <MonoLabel as="span" className="text-bone/60">
            {sketch.text}
          </MonoLabel>
        </div>
      );
    case "grid":
      return (
        <div
          className={`gap-xs grid h-16 ${sketch.cells === 2 ? "grid-cols-2" : "grid-cols-3"}`}
        >
          {Array.from({ length: sketch.cells }, (_, cell) => (
            <div key={cell} className={sketchBox} />
          ))}
        </div>
      );
    case "product":
      return (
        <div
          className={`${sketchBox} px-sm flex h-16 items-center justify-between`}
        >
          <span className="bg-bone/10 h-10 w-6 rounded-sm" />
          <span className="bg-accent/40 h-3 w-12 rounded-sm" />
        </div>
      );
    case "lines":
      return (
        <div
          className={`${sketchBox} gap-xs px-sm flex h-16 flex-col justify-center`}
        >
          <span className="bg-bone/15 h-2 w-full rounded-sm" />
          <span className="bg-bone/10 h-2 w-2/3 rounded-sm" />
        </div>
      );
  }
}

function Screenshot({
  image,
  sizes,
  className,
}: {
  image: CaseStudyImage;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      className={className ?? "block h-auto w-full"}
    />
  );
}

export function WireframesUI({ content }: WireframesUIProps) {
  const { wireframe, prototype } = content;

  return (
    <Section
      theme="dark"
      id="design"
      className="border-bone/15 gap-xl max-md:px-md max-md:py-xl max-md:gap-lg flex flex-col border-t"
    >
      <div className="gap-gutter grid grid-cols-12 items-end">
        <div className="col-span-12 lg:col-span-6">
          <MonoLabel size="md" as="span" className="text-accent pb-sm block">
            {content.label}
          </MonoLabel>
          <Statement theme="dark" as="h2" lines={content.statement} />
        </div>

        <div className="gap-sm col-span-12 flex flex-wrap max-md:hidden lg:col-span-6 lg:justify-end">
          {content.chips.map((chip) => (
            <Chip key={chip} theme="dark" className="bg-dark-surface-container">
              {chip}
            </Chip>
          ))}
        </div>
      </div>

      {/* Wireframe flow, landing page to footer */}
      <div className="p-lg gap-lg border-bone/15 bg-dark-surface-container max-md:p-md max-md:gap-sm flex flex-col rounded-lg border max-md:rounded-md">
        <header className="gap-sm border-bone/15 pb-md flex flex-wrap items-center justify-between border-b max-md:border-b-0 max-md:pb-0">
          <MonoLabel as="span" className="text-accent">
            {wireframe.mobileTitle ? (
              <>
                <span className="md:hidden">{wireframe.mobileTitle}</span>
                <span className="max-md:hidden">{wireframe.title}</span>
              </>
            ) : (
              wireframe.title
            )}
          </MonoLabel>
          <MonoLabel as="span" className="text-muted-dark max-md:hidden">
            {wireframe.summary}
          </MonoLabel>
        </header>

        <ol className="gap-md grid grid-cols-1 max-md:gap-xs md:grid-cols-2 lg:grid-cols-5">
          {wireframe.steps.map((step) => (
            <li
              key={step.label}
              className="p-md gap-sm border-bone/25 bg-dark-surface max-md:border-bone/15 flex flex-col rounded-md border border-dashed md:max-lg:odd:last:col-span-2 max-md:rounded-none max-md:border-0 max-md:border-b max-md:border-solid max-md:bg-transparent max-md:px-0 max-md:py-xs max-md:last:border-b-0"
            >
              <MonoLabel as="span" className="text-muted-dark max-md:text-bone">
                {step.mobileLabel ? (
                  <>
                    <span className="md:hidden">{step.mobileLabel}</span>
                    <span className="max-md:hidden">{step.label}</span>
                  </>
                ) : (
                  step.label
                )}
              </MonoLabel>
              <div className="max-md:hidden">
                <Sketch sketch={step.sketch} />
              </div>
              <p className="text-body-md font-body text-muted-dark max-md:hidden">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Desktop screens in browser frames */}
      {content.desktopRows.map((row) => (
        <div
          key={row[0].url}
          className="gap-gutter grid grid-cols-1 max-md:order-2 max-md:gap-lg md:grid-cols-2"
        >
          {row.map((screen) => (
            <BrowserFrame
              key={screen.url}
              url={screen.url}
              windowDots={screen.windowDots}
              viewportHeight={screen.viewportHeight}
              caption={screen.caption}
            >
              <Screenshot image={screen.image} sizes={desktopSizes} />
            </BrowserFrame>
          ))}
        </div>
      ))}

      {/* Mobile device showcases */}
      <div className="gap-gutter grid grid-cols-1 max-md:order-1 max-md:gap-lg md:grid-cols-2">
        {content.showcases.map((showcase) => (
          <figure
            key={showcase.image.src}
            className="gap-md flex flex-col max-md:gap-sm"
          >
            <div className="p-lg border-bone/15 bg-light-surface flex items-center justify-center rounded-lg border max-md:p-md">
              <Screenshot
                image={showcase.image}
                sizes={showcaseSizes}
                className="h-[380px] w-full object-contain max-md:h-72"
              />
            </div>
            <FigureCaption
              title={showcase.caption.title}
              detail={showcase.caption.detail}
              mobileTitle={showcase.caption.mobile}
            />
          </figure>
        ))}
      </div>

      {/* Mobile screens in phone frames */}
      <div className="gap-xl pt-md grid grid-cols-1 items-center max-md:order-3 max-md:gap-lg max-md:pt-0 md:grid-cols-3">
        {content.mobileRows[0].map((screen, index) => (
          <PhoneFrame
            key={screen.image.src}
            caption={screen.caption}
            className={index === 1 ? "md:mt-lg" : undefined}
          >
            <Screenshot image={screen.image} sizes={phoneTrioSizes} />
          </PhoneFrame>
        ))}
      </div>

      <div className="gap-xl grid grid-cols-1 items-center max-md:order-3 max-md:gap-lg md:grid-cols-2">
        {content.mobileRows[1].map((screen) => (
          <PhoneFrame key={screen.image.src} caption={screen.caption}>
            <Screenshot image={screen.image} sizes={phonePairSizes} />
          </PhoneFrame>
        ))}
      </div>

      {/* Interactive prototype walkthrough */}
      <BrowserFrame
        id="prototype"
        url={prototype.barTitle}
        barLabel={prototype.barLabel}
        windowDots
        mobileBar={
          prototype.mobileBar && {
            url: prototype.mobileBar.title,
            label: prototype.mobileBar.label,
          }
        }
        caption={prototype.caption}
        className="pt-md max-md:order-4 max-md:pt-0"
      >
        <div className="p-lg bg-dark-surface flex justify-center max-md:p-0">
          <div className="border-bone/20 bg-void aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-lg border max-md:max-w-none max-md:rounded-none max-md:border-0">
            <iframe
              src={prototype.videoSrc}
              title={prototype.title}
              className="h-full w-full border-0"
              allow="autoplay; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      </BrowserFrame>
    </Section>
  );
}
