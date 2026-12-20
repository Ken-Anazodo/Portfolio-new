export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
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

export const contactLink: NavLink = {
  label: "Get in touch",
  href: "/#contact",
};

export const backToTopLink: NavLink = { label: "Back to top", href: "/#hero" };

// Placeholder URLs from the design, until the real profiles are supplied.
export const socialLinks: readonly SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com" },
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
    src: "/images/hero.png",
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
  wordmark: { eyebrow: "Kenneth", word: "Anazodo" },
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
