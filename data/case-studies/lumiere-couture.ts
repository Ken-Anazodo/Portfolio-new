import { projects } from "@/data/projects";
import type { CaseStudy } from "@/types/case-study";

const dir = "/images/lumiere-couture";

// The "Next project" panel shows this project's category, tagline and title.
const nextProject = projects.find((project) => project.id === "plateaumed");
if (!nextProject) throw new Error("Next project 'plateaumed' is missing");

export const lumiereCouture = {
  slug: "lumiere-couture",
  metadata: {
    title: "Lumière Couture — UX Case Study | Kenneth Anazodo",
    description:
      "A luxury fashion-house web app designed from mobile to desktop: research, wireframes and responsive UI by Kenneth Anazodo, sole UX designer.",
    openGraphImage: {
      src: `${dir}/og.jpg`,
      alt: "Three phones showing the Lumière Couture mobile web app",
      width: 1200,
      height: 630,
    },
  },
  hero: {
    label: "07 / UX CASE STUDY",
    summary: "A luxury fashion-house web app designed from mobile to desktop.",
    title: "LUMIÈRE COUTURE",
    highlights: [
      {
        title: "Styl Now",
        badge: { label: "Editorial", variant: "outline" },
        body: "AutumnX Collections, Classic Vol. 1 & Lumière Lab lookbooks.",
        mobileBody: "AutumnX Collections, Classic Vol. 1 & Lumière Lab.",
      },
      {
        title: "Product Detail",
        badge: { label: "414 €", variant: "accent-tint" },
        body: "Size 34–44 selector, material specs, size guide & Add to Cart.",
        hideOnMobile: true,
      },
      {
        title: "Basket Checkout",
        badge: { label: "PayPal", variant: "accent-tint" },
        body: "Promo code support, VAT breakdown & 4x PayPal checkout.",
        mobileBody: "Size 34–44, promo code & 4x PayPal checkout.",
      },
    ],
    meta: [
      { term: "Role", value: "Sole UX Designer" },
      { term: "Discipline", value: "UI/UX & Responsive Web" },
      { term: "Scope", value: "Mobile → Desktop" },
      { term: "Platform", value: "Web App" },
    ],
  },
  overview: {
    label: "OVERVIEW",
    statement: [
      "A high-end fashion house web app",
      "blending art, photography, fashion and lifestyle.",
    ],
    paragraphs: [
      "Lumière Couture is known for exquisite craftsmanship, attention to detail, and elegant designs for women who appreciate luxury and sophistication.",
      "As the sole UX designer, Ken designed the responsive web experience from scratch—spanning mobile to desktop—with the support and vision of the co-founders.",
    ],
    mobileParagraph:
      "Lumière Couture is known for exquisite craftsmanship, attention to detail, and elegant designs for women who appreciate luxury and sophistication. As the sole UX designer, Ken designed the responsive web experience—from mobile to desktop—with the co-founders.",
  },
  challenge: {
    label: "PROBLEM & SOLUTION",
    statement: [
      "Bringing tactile studio craft",
      "into a calm, responsive web experience.",
    ],
    cards: [
      {
        label: "01 / THE PROBLEM",
        title: "Cluttered storefronts break the luxury mood",
        body: "Most fashion e-commerce sites crowd editorial photography with dense navigation, promo popups, and rigid desktop layouts that feel cramped on mobile—making bespoke fitting requests feel transactional instead of personal.",
        mobileBody:
          "Most fashion sites crowd editorial photography with promo banners and rigid desktop layouts that feel cramped on mobile—making bespoke fitting requests feel transactional.",
      },
      {
        label: "02 / THE SOLUTION",
        title: "Editorial pacing from mobile to desktop",
        body: "Designed a responsive web app from landing page to footer where silhouettes breathe, fabric details stay front and center, and clients move effortlessly from lookbook discovery to private salon booking on any screen size.",
        mobileBody:
          "A responsive web app from landing page to footer where silhouettes breathe and clients move effortlessly from lookbook discovery to private salon booking.",
      },
    ],
  },
  process: {
    headline: ["FROM STUDIO", "TO FULL WEB", "EXPERIENCE."],
    label: "DESIGN THINKING PROCESS",
    intro:
      "Every decision was shaped directly with the co-founders—moving through all five design thinking stages from discovery interviews to responsive wireframes and interactive prototypes.",
    steps: [
      {
        label: "01 / EMPATHIZE",
        body: "Co-founder interviews, luxury buyer habits, and editorial benchmarks.",
        mobileBody: "Co-founder interviews & luxury buyer habits.",
      },
      {
        label: "02 / DEFINE",
        body: "Pinpointing friction in garment discovery, sizing, and salon booking.",
        mobileBody: "Garment discovery, sizing clarity & salon booking.",
      },
      {
        label: "03 / IDEATE",
        body: "Low-fi wireframe flows mapping landing page to footer across breakpoints.",
        mobileBody: "Landing-to-footer wireframes across breakpoints.",
      },
      {
        label: "04 / DESIGN",
        body: "Warm ivory & ink palette, generous negative space, and crisp hierarchy.",
        mobileBody: "Warm ivory & ink palette with crisp hierarchy.",
      },
      {
        label: "05 / PROTOTYPE",
        body: "Interactive web flows validated from mobile thumb-reach to desktop grid.",
        mobileBody: "Responsive flows from mobile thumb-reach to desktop.",
      },
    ],
  },
  design: {
    label: "WIREFRAMES & UI",
    statement: [
      "From landing page to footer,",
      "responsive across every viewport.",
    ],
    chips: ["Wireframe Flow", "Desktop Web", "Mobile Web"],
    wireframe: {
      title: "WIREFRAME ARCHITECTURE · LANDING PAGE TO FOOTER",
      mobileTitle: "WIREFRAME FLOW · LANDING TO FOOTER",
      summary: "5-SECTION RESPONSIVE FLOW",
      steps: [
        {
          label: "01 · HERO",
          mobileLabel: "01 · Hero & Lifestyle Intro",
          sketch: { kind: "label", text: "Runway Visual" },
          body: "Lifestyle & fashion photography intertwined above the fold.",
        },
        {
          label: "02 · SERIES & LAB",
          mobileLabel: "02 · 02 Series, Catalog & LAB",
          sketch: { kind: "grid", cells: 2 },
          body: "02 Series, Catalog Storefront, Classic & Lumière Lab.",
        },
        {
          label: "03 · CONCEPT",
          mobileLabel: "03 · Concept, AutumnX & Classic",
          sketch: { kind: "grid", cells: 3 },
          body: "Look no. 1 & 2, AutumnX Collections & The Classic Vol. 1.",
        },
        {
          label: "04 · PRODUCT & CART",
          mobileLabel: "04 · Product Detail & Basket",
          sketch: { kind: "product" },
          body: "Size 34–44 selection, Add to Cart, promo & PayPal checkout.",
        },
        {
          label: "05 · LOGIN & FOOTER",
          mobileLabel: "05 · Member Login & Footer",
          sketch: { kind: "lines" },
          body: "Member login, navigation links & oversized wordmark footer.",
        },
      ],
    },
    desktopRows: [
      [
        {
          image: {
            src: `${dir}/HomePage.jpg`,
            alt: "Lumière Couture desktop homepage from hero to footer",
            width: 1440,
            height: 9297,
          },
          url: "lumierecouture.com — Home",
          viewportHeight: 640,
          windowDots: true,
          caption: {
            title: "HOMEPAGE · LANDING TO FOOTER",
            detail: "Hero · 02 Series · Classic · LAB",
            mobile: "DESKTOP HOMEPAGE · SCROLL ↕",
          },
        },
        {
          image: {
            src: `${dir}/ConceptPage.jpg`,
            alt: "Lumière Couture desktop Styl Now concept and collections page",
            width: 1440,
            height: 13593,
          },
          url: "lumierecouture.com/concept",
          viewportHeight: 640,
          windowDots: true,
          caption: {
            title: "CONCEPT & COLLECTIONS",
            detail: "AutumnX · The Classic Vol. 1",
            mobile: "CONCEPT · AUTUMNX & CLASSIC · SCROLL ↕",
          },
        },
      ],
      [
        {
          image: {
            src: `${dir}/StorePage.jpg`,
            alt: "Lumière Couture desktop catalog and storefront page",
            width: 1440,
            height: 4737,
          },
          url: "lumierecouture.com/store",
          viewportHeight: 600,
          caption: {
            title: "CATALOG · STOREFRONT",
            detail: "2-Column Garment Grid · Wishlist",
            mobile: "DESKTOP CATALOG · SCROLL ↕",
          },
        },
        {
          image: {
            src: `${dir}/LabPage.jpg`,
            alt: "Lumière Couture desktop LAB brand story and services page",
            width: 1440,
            height: 3919,
          },
          url: "lumierecouture.com/lab",
          viewportHeight: 600,
          caption: {
            title: "LUMIÈRE LAB · BRAND STORY",
            detail: "About Us · Craftsmanship · 2023",
            mobile: "DESKTOP LUMIÈRE LAB · SCROLL ↕",
          },
        },
      ],
      [
        {
          image: {
            src: `${dir}/Cart1.jpg`,
            alt: "Lumière Couture Classic leather jacket product detail page",
            width: 1440,
            height: 1583,
          },
          url: "lumierecouture.com/classic",
          viewportHeight: 540,
          caption: {
            title: "PRODUCT DETAIL · CLASSIC",
            detail: "Size 34–44 · Add to Cart",
            mobile: "PRODUCT DETAIL · CLASSIC (414 €)",
          },
        },
        {
          image: {
            src: `${dir}/Cart.jpg`,
            alt: "Lumière Couture shopping basket and PayPal checkout page",
            width: 1440,
            height: 1705,
          },
          url: "lumierecouture.com/basket",
          viewportHeight: 540,
          caption: {
            title: "YOUR BASKET · CHECKOUT",
            detail: "Promo Code · PayPal & VAT",
            mobile: "YOUR BASKET · PAYPAL CHECKOUT",
          },
        },
      ],
    ],
    showcases: [
      {
        image: {
          src: `${dir}/img2.png`,
          alt: "Lumière Couture mobile web app screens in three-phone showcase",
          width: 1500,
          height: 1125,
        },
        caption: {
          title: "MOBILE WEB TRIO",
          detail: "Homepage · Lab · Product Cart",
          mobile: "MOBILE WEB TRIO · HOME, LAB & CART",
        },
      },
      {
        image: {
          src: `${dir}/img8.png`,
          alt: "Lumière Couture mobile homepage in two-phone showcase",
          width: 1500,
          height: 1206,
        },
        caption: {
          title: "MOBILE HERO DUO",
          detail: "Lifestyle & Fashion Photography",
          mobile: "MOBILE HERO DUO · 3D SHOWCASE",
        },
      },
    ],
    mobileRows: [
      [
        {
          image: {
            src: `${dir}/HomePage1.jpg`,
            alt: "Lumière Couture mobile web homepage",
            width: 390,
            height: 3765,
          },
          caption: {
            title: "MOBILE HOMEPAGE",
            detail: "Scroll ↕ · 390px",
            mobile: "MOBILE HOMEPAGE · SCROLL ↕",
          },
        },
        {
          image: {
            src: `${dir}/ConceptPage1.jpg`,
            alt: "Lumière Couture mobile Styl Now concept and collections page",
            width: 390,
            height: 9694,
          },
          caption: {
            title: "MOBILE STYL NOW",
            detail: "Scroll ↕ · Collections",
            mobile: "MOBILE STYL NOW · SCROLL ↕",
          },
        },
        {
          image: {
            src: `${dir}/StorePage1.jpg`,
            alt: "Lumière Couture mobile catalog storefront",
            width: 390,
            height: 6040,
          },
          caption: {
            title: "MOBILE CATALOG",
            detail: "Scroll ↕ · Buy Now",
            mobile: "MOBILE CATALOG · SCROLL ↕",
          },
        },
      ],
      [
        {
          image: {
            src: `${dir}/LabPage1.jpg`,
            alt: "Lumière Couture mobile LAB brand story page",
            width: 390,
            height: 1598,
          },
          caption: {
            title: "MOBILE LUMIÈRE LAB",
            detail: "Scroll ↕ · About & Services",
            mobile: "MOBILE LUMIÈRE LAB · SCROLL ↕",
          },
        },
        {
          image: {
            src: `${dir}/LogIn.jpg`,
            alt: "Lumière Couture mobile login screen",
            width: 390,
            height: 844,
          },
          caption: {
            title: "MEMBER LOGIN",
            detail: "Client Access",
            mobile: "MOBILE LOGIN · CLIENT ACCESS",
          },
        },
      ],
    ],
    prototype: {
      title: "Lumière Couture Interactive Prototype Walkthrough",
      barTitle: "Lumière Couture — Prototype Walkthrough",
      barLabel: "Prototype",
      mobileBar: { title: "Prototype Walkthrough", label: "Vimeo" },
      videoSrc:
        "https://player.vimeo.com/video/856129826?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&showinfo=0&is_iframe=true&loop=1&controls=0",
      caption: {
        title: "INTERACTIVE PROTOTYPE",
        detail: "Full Flow Walkthrough · Vimeo",
        mobile: "INTERACTIVE PROTOTYPE · WALKTHROUGH",
      },
    },
  },
  outcome: {
    label: "THE OUTCOME",
    statement: [
      "A cohesive digital flagship",
      "built to expand reach and drive sales.",
    ],
    body: "By pairing editorial photography with a responsive web purchase flow from mobile to desktop, Lumière Couture gained a digital home worthy of its garments—positioning the house to reach new clients and convert Styl Now discovery into orders.",
    mobileBody:
      "Lumière Couture gained a responsive web home worthy of its garments—from mobile to desktop—positioning the house to reach new clients and convert Styl Now discovery into orders.",
    facts: [
      {
        term: "VIEWPORTS COVERED",
        mobileTerm: "VIEWPORTS",
        value: "Mobile → Desktop",
      },
      { term: "CORE FLOWS", value: "Styl Now · Product · Basket" },
      { term: "DELIVERABLES", value: "Wireframes & UI" },
    ],
  },
  next: {
    label: "Next project ↗",
    summary: `${nextProject.category} — ${nextProject.tagline}`,
    title: nextProject.title,
    href: "/#selected-work",
  },
} as const satisfies CaseStudy;
