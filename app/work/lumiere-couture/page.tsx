import type { Metadata } from "next";

import { Contact } from "@/components/sections/home/Contact";
import { Hero } from "@/components/sections/lumiere-couture/Hero";
import { NextProject } from "@/components/sections/lumiere-couture/NextProject";
import { Outcome } from "@/components/sections/lumiere-couture/Outcome";
import { Overview } from "@/components/sections/lumiere-couture/Overview";
import { Process } from "@/components/sections/lumiere-couture/Process";
import { WireframesUI } from "@/components/sections/lumiere-couture/WireframesUI";
import { ProblemSolution } from "@/components/sections/lumiere-couture/ProblemSolution";
import { lumiereCouture } from "@/data/case-studies/lumiere-couture";
import { site } from "@/data/site";

const { metadata: meta } = lumiereCouture;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    siteName: site.name,
    type: "article",
    images: [
      {
        url: meta.openGraphImage.src,
        width: meta.openGraphImage.width,
        height: meta.openGraphImage.height,
        alt: meta.openGraphImage.alt,
      },
    ],
  },
};

export default function LumiereCouturePage() {
  return (
    <main>
      <Hero content={lumiereCouture.hero} />
      <Overview content={lumiereCouture.overview} />
      <ProblemSolution content={lumiereCouture.challenge} />
      <Process content={lumiereCouture.process} />
      <WireframesUI content={lumiereCouture.design} />
      <Outcome content={lumiereCouture.outcome} />
      <NextProject content={lumiereCouture.next} />
      <Contact backToTopHref="#hero" />
    </main>
  );
}
