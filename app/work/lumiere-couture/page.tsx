import type { Metadata } from "next";

import { Hero } from "@/components/sections/lumiere-couture/Hero";
import { Overview } from "@/components/sections/lumiere-couture/Overview";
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
    </main>
  );
}
