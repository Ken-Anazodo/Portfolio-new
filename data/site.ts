export type NavLink = {
  label: string;
  /** Shorter label for small screens. */
  shortLabel?: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Review = {
  /** The second part of the quote is quieter. */
  quote: readonly [string, string];
  name: string;
  role: string;
  /** Project preview beside the quote; an empty panel until one is supplied. */
  image?: { src: string; alt: string; width: number; height: number };
};

export type Reviews = {
  label: string;
  heading: string;
  ratingLabel: string;
  items: readonly Review[];
};

export const site = {
  name: "Kenneth Anazodo",
  monogram: "KA",
  title: "Kenneth Anazodo — Fullstack Developer",
  description:
    "Fullstack developer crafting interactive web experiences and scalable backend systems. Based in Lagos.",
  email: "kenanazodo43@gmail.com",
  availability: "Available for work",
  copyright: "© 2026 Kenneth Anazodo — The Clan Chief",
} as const;

export const homeLink: NavLink = { label: site.monogram, href: "/#hero" };

export const navLinks: readonly NavLink[] = [
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Projects", href: "/#selected-work" },
  { label: "About", href: "/#about" },
];

// Case-study pages (everything under `/work/`) swap in these header links.
export const caseStudyPathPrefix = "/work/";

export const caseStudyNavLinks: readonly NavLink[] = [
  {
    label: "← All projects",
    shortLabel: "Projects",
    href: "/#selected-work",
  },
  { label: "Overview", href: "#overview" },
  { label: "Process", href: "#process" },
  { label: "Design", href: "#design" },
];

export const contactLink: NavLink = {
  label: "Get in touch",
  href: "/#contact",
};

// Labels for the mobile menu button and its full-screen overlay.
export const mobileMenu = {
  openLabel: "Menu",
  closeLabel: "Close",
  dialogLabel: "Mobile navigation menu",
} as const;

export const backToTopLink: NavLink = {
  label: "Back to top",
  shortLabel: "Top",
  href: "/#hero",
};

// LinkedIn is real. The other three are placeholder URLs from the design,
// until the real profiles are supplied.
export const socialLinks: readonly SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kenneth-anazodo" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X / Twitter", href: "https://x.com" },
  { label: "GitHub", href: "https://github.com" },
];

export const hero = {
  headline: ["I BUILD", "WHAT YOU SEE", "AND WHAT RUNS IT."],
  intro: site.description,
  scrollLink: {
    label: "Scroll to follow the thread",
    href: "/#intro",
  },
  tile: {
    src: "/images/art/image_1.png",
    alt: "Glossy off-white 3D squircle tile with bold black code brackets",
  },
} as const;

export const intro = {
  statement: [
    "A Lagos-based fullstack developer",
    "who builds products that solve real problems.",
  ],
  workLink: { label: "See my work", href: "/#selected-work" },
  // Points at About until the CV file is supplied.
  cvLink: { label: "Download CV", href: "/#about" },
  wordmark: {
    eyebrow: "Kenneth",
    word: "Anazodo",
    // Decorative 3D tiles floating around the word.
    tiles: [
      "/images/art/image_2.png",
      "/images/art/image_3.png",
      "/images/art/image_4.png",
    ],
  },
} as const;

export const howIWork = {
  headline: ["FROM WHAT", "USERS SEE", "TO WHAT", "KEEPS IT RUNNING."],
  layers: [
    { name: "Interface", detail: "Layout, state & motion" },
    { name: "API", detail: "Auth, routing & logic" },
    { name: "Data", detail: "Schemas, cache & scale" },
  ],
  summary: "I connect the interface, the logic and the systems underneath.",
} as const;

export const capabilities = {
  headline: ["I BUILD THE EXPERIENCE.", "AND THE SYSTEMS BEHIND IT."],
  groups: [
    {
      title: "Frontend & Creative Dev",
      skills: [
        "React / Next.js",
        "Redux Toolkit / RTK Query",
        "Tailwind CSS",
        "GSAP motion",
      ],
    },
    {
      title: "Backend & APIs",
      skills: [
        "Python",
        "FastAPI / Flask",
        "SQL / SQLAlchemy / Redis",
        "JWT auth & REST APIs",
      ],
    },
  ],
} as const;

// Placeholders from the design until real testimonials arrive.
export const reviews: Reviews = {
  label: "Kind words",
  heading: "What it's like to work with me,",
  ratingLabel: "5 out of 5 stars",
  items: [
    {
      quote: [
        "“[Quote] — Kenneth owned both the frontend craft",
        "and the backend architecture without a single handoff gap.”",
      ],
      name: "[Client name]",
      role: "Product Lead · [Company]",
      image: {
        src: "/images/art/image_10.png",
        alt: "Project preview beside client testimonial",
        width: 1200,
        height: 896,
      },
    },
    {
      quote: [
        "“[Quote] — Fast communication, clean APIs,",
        "and an interface that felt effortless from day one.”",
      ],
      name: "[Client name]",
      role: "Founder · [Company]",
      image: {
        src: "/images/art/image_11.png",
        alt: "Creator platform preview beside client testimonial",
        width: 1200,
        height: 896,
      },
    },
  ],
};

export const about = {
  headline: ["About /", "Ken"],
  statement: [
    "I design and build the full product,",
    "so you only ever deal with one person.",
  ],
  bio: {
    lead: "I'm Kenneth, a fullstack developer based in Lagos. I build interactive web experiences and fully functional, scalable backend solutions — applications that don't just work, but solve real-world problems.",
    followUp:
      "I'm driven by problem-solving and user-centric thinking. I keep improving, stay open-minded, and love collaborating with people who adapt and evolve.",
  },
  portrait: {
    src: "/images/portrait.png",
    alt: "Portrait of Kenneth Anazodo",
    width: 1122,
    height: 1402,
  },
  details: [
    { term: "Based in", value: "Lagos, Nigeria" },
    {
      term: "Stack",
      value: "Python, FastAPI, Flask, React, Next.js, SQL, Redis",
    },
    {
      term: "Interests",
      value:
        "Art direction, creative development, healthtech, Saas, AI, concept design, e-commerce, brand strategy, Web3",
    },
  ],
  status: { term: "Status", value: "Available for collaboration" },
} as const;

export const workingTogether = {
  headline: ["Working /", "together"],
  statement: ["What you can count on,", "whatever the size of the project."],
  principles: [
    {
      title: ["Front to back,", "one person"],
      body: "I build the interface and the system behind it, so nothing gets lost between teams.",
    },
    {
      title: ["Built", "to scale"],
      body: "Clean APIs, solid data models and code that's ready to grow.",
    },
    {
      title: ["Motion", "with purpose"],
      body: "Interactions that guide people, not distract them.",
    },
    {
      title: ["Clear", "communication"],
      body: "Fast replies, honest timelines and options before decisions.",
    },
  ],
} as const;

export const imprint = {
  headline: ["EVERY BUILD", "CARRIES A", "MAKER'S MARK."],
  body: "Mine comes from solving real problems, shaping how things feel, and building the systems that make them work.",
  signature: {
    name: `${site.name}.`,
    role: "Fullstack developer. Curious builder.",
  },
} as const;

export const contact = {
  statement: ["Got a product to build?", "I'll turn it into something real."],
  headline: "Let's talk",
  emailLink: { label: "Email me", href: `mailto:${site.email}` },
  replyNote: "I usually reply within 48 hours.",
} as const;
