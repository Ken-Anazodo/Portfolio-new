import type { Project } from "@/types/project";

export const selectedWork = { label: "Selected work" } as const;

export const projects = [
  {
    id: "plateaumed",
    theme: "dark",
    category: "01 / Health IT",
    tagline: "A health IT platform for modern care.",
    title: "PlateauMed",
    mockups: [
      {
        title: "Patient Record",
        badge: { label: "Triage", variant: "accent-tint" },
        body: { kind: "text", text: "Intake notes, diagnosis & ward routing." },
      },
      {
        title: "Appointment Slot",
        hideOnMobile: true,
        badge: { label: "Schedule", variant: "outline" },
        body: {
          kind: "text",
          text: "Doctor availability & clinic queue sync.",
        },
      },
      {
        title: "Vitals Summary",
        badge: { label: "Live", variant: "accent-tint" },
        body: { kind: "text", text: "Blood pressure, pulse & chart alerts." },
      },
    ],
    stack: ["React", "FastAPI", "Redux Toolkit"],
    link: { label: "Visit live site", href: "https://plateaumed.com" },
  },
  {
    id: "hiring-insights",
    theme: "light",
    category: "02 / Data & Insights",
    tagline: "Turning company hiring data into clear insight.",
    title: "Hiring Insights",
    mockups: [
      {
        title: "Velocity",
        badge: { label: "Trend", variant: "ink-tint" },
        body: { kind: "chart" },
      },
      {
        title: "Top Roles",
        hideOnMobile: true,
        badge: { label: "Indexed", variant: "muted-text" },
        body: {
          kind: "text",
          text: "Backend Engineer · Product Designer · Data Lead",
        },
      },
      {
        title: "CSV Import",
        badge: { label: "Parsed", variant: "solid" },
        body: {
          kind: "text",
          text: "Batch schema check & role normalization.",
        },
      },
    ],
    stack: ["Python", "FastAPI", "Pandas"],
    link: {
      label: "View on GitHub",
      href: "https://github.com/Ken-Anazodo/company-hiring-insights",
    },
  },
  {
    id: "adjunqy",
    theme: "dark",
    category: "03 / Content Platform",
    tagline: "A platform where creators publish and grow.",
    title: "Adjunqy",
    mockups: [
      {
        title: "Post Editor",
        badge: { label: "Draft", variant: "accent-tint" },
        body: {
          kind: "text",
          text: "Rich markdown blocks & scheduled publishing.",
        },
      },
      {
        title: "Creator Profile",
        hideOnMobile: true,
        badge: { label: "Verified", variant: "outline" },
        body: { kind: "text", text: "Custom publication feed & author bio." },
      },
      {
        title: "Reader Feed",
        badge: { label: "Synced", variant: "accent-text" },
        body: { kind: "text", text: "Bookmarks, comments & live updates." },
      },
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "Redux"],
    link: { label: "Visit live site", href: "https://adjunqy.com" },
  },
  {
    id: "zodo-terminal",
    theme: "light",
    category: "04 / E-Commerce",
    tagline: "A Flask-powered online store with smooth motion.",
    title: "Zodo Terminal",
    mockups: [
      {
        title: "Product Card",
        badge: { label: "Catalog", variant: "ink-text" },
        body: {
          kind: "text",
          text: "Variant picker & live stock state.",
          balanceOnTablet: true,
        },
      },
      {
        title: "Cart Drawer",
        hideOnMobile: true,
        badge: { label: "AJAX Sync", variant: "ink-tint" },
        body: {
          kind: "text",
          text: "Instant quantity updates without reload.",
        },
      },
      {
        title: "Order Status",
        badge: { label: "Confirmed", variant: "solid" },
        body: { kind: "text", text: "Checkout validation & dispatch queue." },
      },
    ],
    stack: ["Flask", "AJAX", "GSAP"],
    link: {
      label: "Visit live site",
      href: "https://zodoterminal.pythonanywhere.com",
    },
  },
  {
    id: "beta-disney",
    theme: "dark",
    category: "05 / E-Commerce",
    tagline: "A full storefront experience.",
    title: "Beta Disney",
    mockups: [
      {
        title: "Product Grid Tile",
        hideOnMobile: true,
        badge: { label: "In Stock", variant: "outline" },
        body: {
          kind: "text",
          text: "Quick-add variant selector & instant filtering.",
        },
      },
      {
        title: "Checkout Flow",
        badge: { label: "Multi-step", variant: "accent-text" },
        body: {
          kind: "text",
          text: "Shipping address validated & carrier selected.",
        },
      },
      {
        title: "Payment Status",
        badge: { label: "Settled", variant: "accent-tint" },
        body: { kind: "code", text: "Webhook verified · 200 OK" },
      },
    ],
    stack: ["React", "Node.js"],
    link: { label: "Visit live site", href: "https://betadisney.com" },
  },
  {
    id: "headborn-studios",
    theme: "light",
    category: "06 / Studio Portfolio",
    tagline: "An animated portfolio for a creative studio.",
    title: "Headborn Studios",
    mockups: [
      {
        title: "Project Thumbnail",
        hideOnMobile: true,
        badge: { label: "Reel", variant: "ink-tint" },
        body: {
          kind: "text",
          text: "Full-bleed hover preview with cursor tracking.",
        },
      },
      {
        title: "Motion Timeline",
        badge: { label: "GSAP", variant: "ink-text" },
        body: {
          kind: "text",
          text: "ScrollTrigger choreographed case-study transitions.",
        },
      },
      {
        title: "Contact Form",
        badge: { label: "Brief", variant: "solid" },
        body: { kind: "text", text: "Scope, budget & timeline intake." },
      },
    ],
    stack: ["JavaScript", "GSAP"],
    link: { label: "Visit live site", href: "https://headbornstudios.com" },
  },
  {
    id: "lumiere-couture",
    theme: "dark",
    category: "07 / UX Case Study",
    tagline: "A luxury fashion-house app designed from scratch.",
    title: "Lumière Couture",
    mockups: [
      {
        title: "Lookbook Card",
        badge: { label: "Atelier", variant: "outline" },
        body: {
          kind: "text",
          text: "Editorial runway gallery with fabric zoom.",
        },
      },
      {
        title: "Product Detail",
        hideOnMobile: true,
        badge: { label: "Bespoke", variant: "accent-text" },
        body: {
          kind: "text",
          text: "Private fitting booking & measurement guide.",
        },
      },
      {
        title: "Wishlist",
        badge: { label: "Saved", variant: "accent-tint" },
        body: { kind: "text", text: "Curated pieces saved for private salon." },
      },
    ],
    stack: ["UI Design"],
    // The page arrives in Phase 2; prefetching it now logs a 404.
    link: {
      label: "Read case study",
      href: "/work/lumiere-couture",
      prefetch: false,
    },
  },
] as const satisfies readonly Project[];

export type ProjectId = (typeof projects)[number]["id"];
