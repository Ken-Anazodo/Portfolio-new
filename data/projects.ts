import type { Project } from "@/types/project";

export const selectedWork = { label: "Selected work" } as const;

export const projects = [
  {
    id: "plateaumed",
    theme: "dark",
    category: "01 / Health IT",
    tagline: "A health IT platform for pharmacies and hospitals.",
    title: "PlateauMed",
    fitTitle: true,
    snapshots: [{ title: "Online order", gap: "xs", blocks: [{ kind: "line", spans: ["Online order paid"], bold: true }, { kind: "line", spans: ["Order ", { text: "#PH-2041", mono: true, tone: "strong" }, " · ", { text: "₦18,450", mono: true, bold: true, tone: "strong" }], muted: true }], status: { label: "Paid" } }, { title: "Inventory sync", gap: "xs", blocks: [{ kind: "line", spans: ["Stock updated everywhere"], bold: true }, { kind: "line", spans: ["In-store ", { text: "42 → 41", mono: true, tone: "strong" }, " · Online ", { text: "42 → 41", mono: true, tone: "strong" }], muted: true }], status: { label: "Synced" } }, { title: "EHR / Outpatient", gap: "sm", blocks: [{ kind: "line", spans: ["Lab test ordered: ", { text: "Full Blood Count", bold: true, tone: "strong" }], muted: true }, { kind: "progress" }], status: { label: "Result ready" } }],
    stack: ["React", "FastAPI", "Redux Toolkit"],
    link: { label: "Visit live site", href: "https://plateaumed.com" },
  },
  {
    id: "hiring-insights",
    theme: "light",
    category: "02 / Data & Insights",
    tagline: "Turning company hiring data into clear insight.",
    title: "Hiring Insights",
    snapshots: [{ title: "CSV import", gap: "xs", blocks: [{ kind: "line", spans: ["company_attributes.csv · job_post_by_city.csv · job_post_by_job_family.csv"], muted: true, size: "code", breakAll: true }, { kind: "line", spans: ["1K+ rows normalized"], bold: true }], status: { label: "Loaded" } }, { title: "Top roles & median salary", gap: "xs", blocks: [{ kind: "line", spans: [{ text: "General Manager", bold: true }, " ", { text: "$190,000", mono: true, bold: true }] }, { kind: "line", spans: ["[X] · [X]"], muted: true, size: "code" }], status: { label: "Ranked" } }, { title: "Job postings by city", tone: "dark", gap: "bars", blocks: [{ kind: "bars", rows: [{ label: "New York", value: "full" }, { label: "San Francisco", value: "most" }, { label: "Austin", value: "half" }] }], status: { label: "Rendered" } }],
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
    tagline: "AI-powered content creation for social media.",
    title: "Adjunqy",
    snapshots: [{ title: "AI generate", gap: "xs", blocks: [{ kind: "line", spans: ["Brief: ", { text: "\"Launch post for a summer drop\"", bold: true, tone: "strong" }], muted: true }, { kind: "line", spans: ["5 drafts generated"], bold: true }, { kind: "tags", tags: ["#summer", "#drop"] }], status: { label: "Bulk ready" } }, { title: "Scheduler", gap: "sm", blocks: [{ kind: "line", spans: ["Queued across ", { text: "3 platforms", bold: true, tone: "strong" }, " · ", { text: "Fri 10:00", mono: true, bold: true, tone: "strong" }], muted: true }, { kind: "week", days: ["M", "T", "W", "T", "F", "S", "S"], active: 4 }], status: { label: "Scheduled" } }, { title: "Team review", gap: "xs", blocks: [{ kind: "line", spans: ["Editor → Reviewer"], bold: true }, { kind: "line", spans: ["\"Draft submitted for approval\""], muted: true }], status: { label: "Awaiting review", quiet: true } }],
    stack: ["Next.js", "Node.js", "MongoDB", "Redux"],
    link: { label: "Visit live site", href: "https://adjunqy.com" },
  },
  {
    id: "zodo-terminal",
    theme: "light",
    category: "04 / E-Commerce",
    tagline: "A Flask fashion store with Paystack checkout.",
    title: "Zodo Terminal",
    snapshots: [{ title: "Cart", gap: "sm", blocks: [{ kind: "line", spans: [{ text: "\"Added to cart\"", bold: true }, " · ", { text: "3 items", mono: true, bold: true }] }, { kind: "stepper", value: 3 }], status: { label: "Success" } }, { title: "Admin dashboard", gap: "xs", blocks: [{ kind: "line", spans: ["\"Product added successfully\""], bold: true }, { kind: "line", spans: ["Image uploaded to Cloudinary"], muted: true }], status: { label: "Published" } }, { title: "Paystack", tone: "dark", gap: "xs", blocks: [{ kind: "line", spans: ["\"Transaction initialized\" → ", { text: "\"Payment verified\"", bold: true, tone: "strong" }], muted: true }, { kind: "line", spans: ["Ref ", { text: "ZT-8F21C", mono: true, bold: true, tone: "strong" }], muted: true }], status: { label: "Successful" } }],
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
    tagline: "A storefront for computing devices.",
    title: "Beta Disney",
    snapshots: [{ title: "Product", gap: "xs", blocks: [{ kind: "line", spans: [{ text: "iPhone 11 Pro Max", bold: true }, " · ", { text: "₦390,000", mono: true, bold: true }] }, { kind: "detail-stepper", label: "Category: Phones", value: 1 }], status: { label: "In stock" } }, { title: "Categories", gap: "xs", blocks: [{ kind: "line", spans: [{ text: "Laptops", bold: true }, " · ", { text: "Phones & Accessories", bold: true }, " · Networking · Servers · Gaming ", { text: "+6", mono: true, tone: "muted" }] }], status: { label: "11 categories", quiet: true } }, { title: "Checkout", gap: "xs", blocks: [{ kind: "line", spans: ["Cart (2)"], bold: true }, { kind: "line", spans: ["Free delivery in Lagos · Secure payment"], muted: true }], status: { label: "Ready to pay" } }],
    stack: ["React", "Node.js"],
    link: { label: "Visit live site", href: "https://betadisney.com" },
  },
  {
    id: "headborn-studios",
    theme: "light",
    category: "06 / Studio Portfolio",
    tagline: "An animated portfolio for a fashion styling studio.",
    title: "Headborn Studios",
    snapshots: [{ title: "Project record", gap: "sm", blocks: [{ kind: "group", blocks: [{ kind: "line", spans: [{ text: "Johnny Drille", bold: true }, " · ", { text: "\"Ta Ta Ta Remix\"", bold: true }] }, { kind: "line", spans: ["Style direction & costume design"], muted: true, size: "small" }] }, { kind: "media" }], status: { label: "Loaded" } }, { title: "Artist roster", gap: "sm", blocks: [{ kind: "line", spans: [{ text: "Johnny Drille", bold: true }, " · ", { text: "Mr Eazi", bold: true }, " · Tony Dada · Bayanni ", { text: "+4", mono: true, tone: "muted" }] }, { kind: "dots" }], status: { label: "8 artists", quiet: true } }, { title: "Newsletter", tone: "dark", gap: "xs", blocks: [{ kind: "line", spans: ["email field → ", { text: "\"Subscribed\"", bold: true, tone: "strong" }], muted: true }, { kind: "line", spans: ["via SheetDB API"], muted: true, size: "code" }], status: { label: "Saved" } }],
    stack: ["JavaScript", "GSAP"],
    link: { label: "Visit live site", href: "https://hbstudios.vercel.app/" },
  },
  {
    id: "lumiere-couture",
    theme: "dark",
    category: "07 / UX Case Study",
    tagline: "A luxury fashion e-commerce experience designed from scratch.",
    title: "Lumière Couture",
    snapshots: [{ title: "Product detail", gap: "xs", blocks: [{ kind: "line", spans: ["Silk evening dress"], bold: true }, { kind: "line", spans: ["Fabric: Mulberry silk"], muted: true, size: "small" }, { kind: "tags", tags: ["Evening", "Gala"], action: "Find my size" }], status: { label: "Size guide", quiet: true } }, { title: "Checkout", gap: "sm", blocks: [{ kind: "toggle", label: "\"Continue as guest\"" }, { kind: "fields" }], status: { label: "Secure checkout", quiet: true } }, { title: "Design process", gap: "xs", blocks: [{ kind: "line", spans: ["Empathize → Define → Ideate → Prototype → Test"], bold: true, size: "compact" }, { kind: "line", spans: ["3 weeks · Figma"], muted: true, size: "code" }], status: { label: "Tested" } }],
    stack: ["UI Design"],
    link: { label: "Read case study", href: "/work/lumiere-couture" },
  },
] as const satisfies readonly Project[];

export type ProjectId = (typeof projects)[number]["id"];
