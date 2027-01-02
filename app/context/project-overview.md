# The Clan Chief: Portfolio of Kenneth Anazodo

## Overview

The Clan Chief is the personal portfolio site of Kenneth Anazodo, a Lagos-based
fullstack developer. It's for recruiters, hiring managers, agencies and
founders who need someone to build a product end to end. It shows, in one
place, that I build both what users see (interactive, motion-rich interfaces)
and what runs underneath (APIs, data and backend systems). It replaces the
current site at theclanchief.vercel.app with an editorial, animation-led design
built around a "living thread" that runs through every section. Each project
gets a full-screen panel, and every page ends in a clear way to contact me.

## Goals

1. Make my fullstack positioning clear within the first screen: a visitor
   understands "I build what you see and what runs it" without scrolling.
2. Get a visitor from landing to a contact action (email, CV or social link)
   in no more than two clicks from any section.
3. Present 7 selected projects, each with its stack, a one-line description
   and a working link to a live site, GitHub repo or case study.
4. Score 90+ in Lighthouse for Performance, Accessibility, Best Practices and
   SEO on both mobile and desktop.
5. Publish the Lumière Couture UX case study as a full page that walks
   through the problem, my process and the final designs.
6. Build the site from reusable, typed components so new pages converted from
   Stitch designs (starting with the Lumière Couture case study) reuse them
   instead of starting over.

## Core User Flow

1. Visitor lands on the home page and reads the hero statement: "I build what
   you see and what runs it."
2. Visitor scrolls (following the thread) through the intro and the How I Work
   section (Interface → API → Data).
3. Visitor scans Capabilities: Frontend & Creative Dev, and Backend & APIs.
4. Visitor browses Selected Work, one full-screen panel per project, and opens
   a live site, GitHub repo or the Lumière Couture case study.
5. Visitor reads About and Working Together to understand who I am and what
   working with me looks like.
6. Optionally, visitor opens the Lumière Couture case study, reads the
   problem, solution and process, views the desktop and mobile designs, then
   returns to all projects or gets in touch.
7. Visitor reaches Contact and emails me, downloads my CV or follows a social
   link. The fixed nav "Get in touch" button and the "Available for work" tab
   offer this shortcut from anywhere on the page.

## Features

### Navigation & Layout

- Fixed glass-pill header with the KA monogram, section links (Capabilities,
  Projects, About) and a "Get in touch" button.
- Fixed vertical "Available for work" tab on the right edge (desktop).
- Smooth scrolling between sections; "Back to top" link in the footer.
- Alternating dark (#070605) and light (#F1EEE6) sections, with a burnt-orange
  (#C85000) contact section.

### Home Page Sections

- Hero: giant display headline, a 3D tile that tilts with the cursor, the
  start of the thread, and a short location/role line.
- Intro: two-line statement, "See my work" and "Download CV" actions, and a
  giant "Anazodo" wordmark.
- How I Work: Interface → API → Data diagram connected by the thread.
- Capabilities: two cards listing frontend and backend skills.
- Selected Work: 7 full-screen project panels (PlateauMed, Hiring Insights,
  Adjunqy, Zodo Terminal, Beta Disney, Headborn Studios, Lumière Couture),
  each with a category, tagline, giant title, three product-snapshot
  cards, a 3D tile over the title, tech chips and an outbound link.
- Kind Words: two client testimonials with a star rating and a project
  preview. Built but hidden until real testimonials arrive.
- About: headline, two-line statement, bio, portrait and an info list (Based
  in, Stack, Interests, Status).
- Working Together: four principles in a 2×2 grid.
- Imprint: "Every build carries a maker's mark" statement with a fingerprint
  drawn by the thread.
- Contact: "Let's talk" wordmark, "Email me" button, reply-time note, and a
  footer with social links and copyright.

### Lumière Couture Case Study Page

- Case-study nav: "← All projects", Overview, Process, Design and "Get in
  touch", plus the shared KA monogram and availability tab.
- Hero: "07 / UX Case Study" label, giant "Lumière Couture" title with the
  thread, a one-line summary, and three highlight cards (STYL Now lookbooks,
  Product Detail, Basket Checkout).
- Overview: the brand (luxury fashion house) and my role as sole UX designer
  working with the co-founders, from mobile to desktop.
- Problem & Solution: two cards, "Cluttered storefronts break the luxury mood"
  and "Editorial pacing from mobile to desktop".
- Process: five steps on the thread (Empathize, Define, Ideate, Design,
  Prototype).
- Wireframes & UI: the 5-section wireframe flow (Hero, Series & Lab, Concept,
  Product & Cart, Login & Footer), then desktop screens (Homepage, Concept &
  Collections, Store/Catalog, Lab, Product Detail, Basket & Checkout) and
  mobile screens (Homepage, STYL Now, Catalog, Lab, Product), shown in
  browser and phone frames, a "Prototype" browser frame with the lazy-loaded
  Vimeo video, and two showcase images (three-phone and two-phone).
- Outcome: statement, summary paragraph and three facts.
- Next project: a giant PlateauMed link to the Selected Work section.
- Closing Contact section and footer, shared with the home page ("Back to top"
  returns to the case-study hero).

### Motion & Interaction

- Living thread: an orange SVG line that runs through and links the sections.
- Cursor-tilt on the hero tile.
- Blur-and-fade reveal on headlines.
- Underline wipe and arrow nudge on links; scale-up on buttons.
- All motion respects `prefers-reduced-motion`.

### Technical Foundation

- Next.js (App Router) + TypeScript (strict) + Tailwind CSS v4.
- Design tokens (colours, type scale, spacing, radii, motion timings) defined
  once in the theme.
- Reusable UI components (Section, Button, EditorialLink, Card, Chip,
  DisplayHeading, ProjectCard, BrowserFrame, PhoneFrame, ProcessSteps) and
  typed data files for projects, site content and case studies (the reusable
  `CaseStudy` type).
- Fully responsive, following the separate desktop and mobile Stitch designs
  (the mobile wireframe is still to be exported), with mobile type sizes for
  every display style.

## Scope

### In Scope

- Home page converted from the Stitch design with pixel-level fidelity.
- Shared layout (header, availability tab, footer) used by every page.
- Reusable component library and design tokens for future pages.
- Lumière Couture case study page (the only project with a case study),
  including its desktop and mobile screen showcases.
- Downloadable CV.
- SEO metadata and Open Graph image.
- Deployment to Vercel.

### Out of Scope

- Case study pages for projects other than Lumière Couture (they link out to
  their live site or GitHub).
- A CMS or admin panel; content lives in typed data files.
- A blog or articles section.
- A contact form with a backend; contact is by email link.
- User accounts, authentication or a database.
- A dark/light theme toggle; each section has a fixed theme.
- Scroll-linked thread drawing; the thread is static for now.
- Multiple languages.

## Success Criteria

1. The home page renders all 10 sections in order and matches the Stitch
   design at desktop (1440px) and, once the mobile wireframe is exported, at
   mobile (375px) widths.
2. Every nav, footer and in-page link reaches its target section, including
   from other pages (via `/#section` links).
3. Each of the 7 project links opens the correct live site, GitHub repo or case
   study.
4. "Email me" opens a pre-addressed email; "Download CV" downloads the CV file.
5. The hero tile tilts with the cursor, and the tilt and reveal animations
   switch off when reduced motion is enabled.
6. `npx tsc --noEmit`, `npm run build` and `npm run lint` all pass with zero
   errors.
7. Lighthouse scores are 90+ in all four categories on mobile and desktop.
8. No placeholder content remains: the reply-time note, social links and CV
   link are all real.
9. The Lumière Couture case study page shows its hero, overview, problem and
   solution, five-step process, desktop and mobile screens, outcome, next
   project and contact. Its "All projects" link returns to the Selected Work
   section, and the home page's "Read case study" link opens it.
10. The case study page is built mostly from existing `components/ui/`
    components, with only page-specific sections added.