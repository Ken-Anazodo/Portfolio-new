import type { BadgeVariant } from "@/types/project";

export type CaseStudyImage = {
  /** Path under `public/`, e.g. `/images/lumiere-couture/HomePage.jpg`. */
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type CaseStudyCaption = {
  title: string;
  detail: string;
  /** One line that replaces the title and detail on phones (below 768px). */
  mobile?: string;
};

/** A full-page desktop screenshot shown in a scrollable browser frame. */
export type BrowserScreen = {
  image: CaseStudyImage;
  /** Text in the frame's URL bar. */
  url: string;
  /** Height of the scrollable viewport, in px. */
  viewportHeight: 540 | 600 | 640;
  /** The export shows window dots only on some frames. */
  windowDots?: true;
  caption: CaseStudyCaption;
};

/** A presentation image (device mockups) on a light panel. */
export type Showcase = {
  image: CaseStudyImage;
  caption: CaseStudyCaption;
};

/** A full-page mobile screenshot shown in a scrollable phone frame. */
export type PhoneScreen = {
  image: CaseStudyImage;
  caption: CaseStudyCaption;
};

/** The simplified drawing inside one wireframe-flow step. */
export type WireframeSketch =
  | { kind: "label"; text: string }
  | { kind: "grid"; cells: 2 | 3 }
  | { kind: "product" }
  | { kind: "lines" };

export type CaseStudy = {
  slug: string;
  metadata: {
    title: string;
    description: string;
    openGraphImage: CaseStudyImage;
  };
  hero: {
    label: string;
    summary: string;
    title: string;
    highlights: readonly {
      title: string;
      badge: { label: string; variant: BadgeVariant };
      body: string;
      /** Shorter text for phones (below 768px). */
      mobileBody?: string;
      /** Left out of the phone layout (below 768px). */
      hideOnMobile?: true;
    }[];
    meta: readonly { term: string; value: string }[];
  };
  overview: {
    label: string;
    statement: readonly [string, string];
    paragraphs: readonly [string, string];
    /** One merged paragraph that replaces both on phones (below 768px). */
    mobileParagraph?: string;
  };
  challenge: {
    label: string;
    statement: readonly [string, string];
    cards: readonly {
      label: string;
      title: string;
      body: string;
      /** Shorter text for phones (below 768px). */
      mobileBody?: string;
    }[];
  };
  process: {
    headline: readonly string[];
    label: string;
    intro: string;
    steps: readonly {
      label: string;
      body: string;
      /** Shorter text for phones (below 768px). */
      mobileBody?: string;
    }[];
  };
  design: {
    label: string;
    statement: readonly [string, string];
    chips: readonly string[];
    wireframe: {
      title: string;
      /** Shorter title for phones (below 768px); the summary is hidden there. */
      mobileTitle?: string;
      summary: string;
      steps: readonly {
        label: string;
        /** Phones (below 768px) show only this line, without sketch or text. */
        mobileLabel?: string;
        sketch: WireframeSketch;
        body: string;
      }[];
    };
    /** Each row is two browser frames side by side. */
    desktopRows: readonly (readonly [BrowserScreen, BrowserScreen])[];
    showcases: readonly [Showcase, Showcase];
    /** Row 1 holds three phone screens, row 2 holds two. */
    mobileRows: readonly [
      readonly [PhoneScreen, PhoneScreen, PhoneScreen],
      readonly [PhoneScreen, PhoneScreen],
    ];
    prototype: {
      title: string;
      /** Text in the frame's bar. */
      barTitle: string;
      barLabel: string;
      /** Bar text on phones (below 768px). */
      mobileBar?: { title: string; label: string };
      videoSrc: string;
      caption: CaseStudyCaption;
    };
  };
  outcome: {
    label: string;
    statement: readonly [string, string];
    body: string;
    /** Shorter text for phones (below 768px). */
    mobileBody?: string;
    facts: readonly {
      term: string;
      value: string;
      /** Shorter term for phones (below 768px). */
      mobileTerm?: string;
    }[];
  };
  next: {
    label: string;
    summary: string;
    title: string;
    href: string;
  };
};
