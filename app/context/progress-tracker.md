# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- In progress: Phase 1, home page conversion.

## Current Goal

- Convert `stitch/home.html` into the home page (`app/page.tsx`), unit by
  unit, building the reusable component library along the way.

## Completed

- Removed create-next-app boilerplate: `globals.css` reduced to
  the Tailwind import, default SVGs deleted from `public/`,
  `page.tsx` replaced with a centered placeholder.
- **Unit 1, project setup:** tokens and motion classes in `globals.css`,
  Archivo / Inter Tight / IBM Plex Mono via `next/font`, `lib/utils.ts`,
  `lib/theme.ts`, installed `clsx` and `tailwind-merge`. Type check, lint
  and build pass.

- **Unit 2, UI building blocks:** the nine components plus `SmartLink` and
  `components/ui/README.md`. Computed styles match the export at 1440px and
  375px. Type check, lint and build pass. Hover states get checked in place
  as sections use them.

- **Unit 3, shared layout:** `data/site.ts`, `Header` and
  `AvailabilityTab` in `app/layout.tsx`, page metadata. `Footer` is built
  and goes inside Contact in Unit 12. Styles match the export at 1440px and
  375px; links, tab order, hover and reduced motion checked.

- **Unit 4, Hero:** `Hero` section and `HeroTile` client component, copy in
  `data/site.ts`. Matches the export at 1440px and 375px; tilt, cursor-leave
  and reduced motion checked. The section is `min-h-screen` (the export's
  fixed 1024px is Stitch's preview stand-in).

- **Unit 5, Intro:** statement, actions and "Anazodo" wordmark, copy in
  `data/site.ts`. Matches the export at 1440px and 375px; links, button
  hover and the hero scroll link checked.

- **Unit 6, How I Work:** Interface → API → Data diagram, copy in
  `data/site.ts`, new shared `StatusDot` (also used by `AvailabilityTab`).
  Matches the export at 1440px and 375px.

- **Unit 7, Capabilities:** headline, thread arc and two skill cards, copy
  in `data/site.ts`. Matches the export at 1440px and 375px; the
  "Capabilities" nav link scrolls to it.

- **Unit 8, Selected Work:** `data/projects.ts`, `types/project.ts`,
  `ProjectCard`, line art and sticky label. All elements match the export at
  1440px and 375px; links and nav scroll checked.

- **Unit 9, About:** headline, statement, bios, portrait and info list, copy
  in `data/site.ts`. Styles match the export at 1440px and 375px; the
  "About" nav link scrolls to it.

- **Unit 10, Working Together:** headline, statement and four principle
  cards, copy in `data/site.ts`. Matches the export at 1440px and 375px.

- **Unit 11, Imprint:** headline, signature and fingerprint thread, copy in
  `data/site.ts`. Matches the export at 1440px and 375px.

- **Unit 12, Contact:** statement, "Let's talk", email button, knot thread
  and the `Footer`, copy in `data/site.ts`. Matches the export at 1440px and
  375px; links, "Back to top", focus outlines and hover checked.

- **Unit 13, page polish:** Open Graph image (`app/opengraph-image.png` and
  its alt text). The whole page matches the export at 1440px and 375px, apart
  from the portrait, whose export link no longer loads. Keyboard and reduced
  motion checked. Lighthouse scores 100 for Performance, Accessibility, Best
  Practices and SEO on mobile and desktop (local production build).

## In Progress

- Feature spec `feature-specs/01-home.md`: Unit 13 is done and waiting for
  review.
- Feature spec `feature-specs/02-home-mobile.md` (Unit 14, mobile wireframe
  match, designed at 390px): in progress. Report approved, mobile menu
  approved. Units: 1 Header and Hero (done, waiting for review), 2 Intro and
  How I Work, 3 Capabilities and Selected Work, 4 About to Contact.
  - **Unit 1 done:** mobile `MobileMenu` client component (MENU button and
    full-screen overlay: Escape, CLOSE, link click, focus trap, scroll lock,
    focus returns to MENU, closes if the window grows past `md`),
    `MobileContactPill` (fixed bottom pill), header padding, Hero (type,
    spacing, 144px tile, mobile thread), `display-hero-mobile` and
    `display-section-mobile` tokens set to 56px / 0.84 / -0.085em. Menu
    labels in `data/site.ts` (`mobileMenu`). Checked in Chrome at 320, 375 and
    390px (no sideways scroll, menu and Hero match the export), 1440px
    unchanged, 768px header unchanged. Tap targets 44px or taller.
  - **Unit 2 done (Intro and How I Work), waiting for review:** Intro gets
    mobile padding, a straight 64px thread, 8px-tighter spacing, the 84px
    wordmark (token `wordmark-lg-mobile` now 84px / 1 / -0.04em, shrinks
    below 390px so it never clips) and a 44px "Download CV" target. How I
    Work gets the vertical INTERFACE / API / DATA diagram with dots on the
    left (fixes the INTERFACE overflow and hidden dot) and heading, card and
    summary spread top, middle and bottom. At 390px both sections match the
    export (Intro is the same height, 443px). No sideways scroll at 320, 375
    or 390px. At 768px and 1440px both sections are pixel-identical to the
    previous commit.
  - **Unit 3 done (Capabilities and Selected Work), waiting for review:**
    Capabilities gets stacked cards with a short connector thread, title
    dots and tighter spacing. Selected Work gets the straight centre thread,
    stacked header, left-aligned 72px titles (token `display-giant-mobile`,
    shrinks below 390px so words that fit at 390px still fit), two mockups
    per project, smaller chart bars, and the icon moved into the footer next
    to the chips. The mobile design shows two of the three mockups, so each
    project's hidden one is marked `hideOnMobile` in `data/projects.ts`
    (first mockup for Beta Disney and Headborn, second for the others). The
    project link has a 44px tap area with no layout change. At 390px the
    panels match the export; no sideways scroll at 320, 375 or 390px. At
    768px and 1440px Capabilities and project panels 1, 3, 6 and 7 are
    pixel-identical to the previous commit (panels 2, 4 and 5 use the same
    classes but weren't compared).
  - **Unit 4 done (About to Contact), waiting for review:** About
    (84px heading that shrinks below 390px, portrait before the bios,
    stacked detail rows), Working Together (one-line headings and titles on
    mobile, `p-md` cards), Imprint (smaller fingerprint, tighter spacing),
    Contact (no knot on mobile, 84px "Let's talk", stacked button and reply
    note, `pb-24`) and Footer (links row, then copyright with "Top ↑";
    `shortLabel` "Top" in `data/site.ts`). New `tap-area-mobile` and
    `tap-area-down` classes in `globals.css` give 44px tap areas without
    moving the layout; Hero and project links now use them too. At 390px
    About, Working Together, Imprint and Contact are the same height as the
    export (1310, 821, 793, 599px) and look the same. No sideways scroll at
    320, 375 or 390px. At 768px and 1440px all four are pixel-identical to
    the previous commit.
  - **Final checks:** Lighthouse mobile, local production build: Performance
    100, Accessibility 100, Best Practices 100, SEO 100.
  - Notes: the menu link size shrinks below 390px so "CAPABILITIES" doesn't
    overflow. Unit 14 stays open until I've confirmed the page matches both
    designs.

## Next Up

### Phase 1: Home page (`stitch/home.html`)

1. **Project setup:** design tokens in `globals.css` (`@theme`: colours,
   type scale, spacing, radii, motion), global motion classes, fonts via
   `next/font`, `lib/utils.ts` (`cn()`), `lib/theme.ts`.
2. **UI building blocks:** `Section`, `Button`, `EditorialLink`, `Card`,
   `Badge`, `Chip`, `DisplayHeading`, `Statement`, `MonoLabel`, plus
   `components/ui/README.md`.
3. **Shared layout:** `data/site.ts` (nav, social links, contact), `Header`,
   `AvailabilityTab`, `Footer`, wired into `app/layout.tsx` with metadata.
4. **Hero:** section plus the `HeroTile` client component (cursor tilt,
   reduced-motion check).
5. **Intro:** statement, actions, "Anazodo" wordmark.
6. **How I Work:** Interface → API → Data diagram.
7. **Capabilities:** two capability cards.
8. **Selected Work:** `data/projects.ts` (7 projects), `ProjectCard`, sticky
   "Selected work" label.
9. **About:** bio, portrait, info list.
10. **Working Together:** four principles.
11. **Imprint:** statement and fingerprint thread.
12. **Contact:** "Let's talk", email button, Footer placement.
13. **Page polish:** full-page check against the Stitch design at 1440px and
    375px, Open Graph image, Lighthouse run.
14. **Mobile wireframe match:** built in four units (see In Progress),
    against `stitch/home-mobile.html`. Mobile issues that the export also
    had, now fixed:
    - How I Work, 375px: "INTERFACE" overflows its column and hides its dot.
      Suggested fix: smaller column gaps on mobile and a non-shrinking dot.
    - Header, 375px: "Get in touch" wraps onto two lines.
    - Contact, 375px: the knot thread crosses the statement text.

### Phase 2: Lumière Couture case study (`/work/lumiere-couture`)

1. Export the case study from Stitch to `stitch/lumiere-case-study.html`.
2. Case-study nav variant and hero (title, summary, three highlight cards).
3. Overview, and Problem & Solution.
4. Process (five steps on the thread).
5. Wireframes & UI: wireframe flow, desktop and mobile screen showcases.
6. Closing section (to be confirmed, see Open Questions) and page polish.

### Phase 3: Launch

1. Fill in all placeholders (see Open Questions).
2. Final Lighthouse and accessibility pass.
3. Deploy to Vercel and point the domain.

## Open Questions

- **Placeholders on the page:** "[X] hours", the four social links, the
  "Download CV" link and the favicon (still the Next.js default) are
  placeholders.
- **Favicon:** which icon should replace the Next.js default?
- **"PlateauMed" line break:** at 1440px the "D" drops to a second line, as
  in the export. Keep it, or shrink the title so it fits on one line?
- **Site URL:** once the domain is set, add `metadataBase` in
  `app/layout.tsx`. Local builds warn about it and use `localhost` for the
  Open Graph image address.
- **Reply time:** what goes in "I usually reply within [X] hours"?
- **Social links:** real URLs for LinkedIn, Instagram, X and GitHub (the
  design uses generic ones).
- **CV:** the CV file to add to `public/`; "Download CV" currently links to
  `#about`.
- **Portrait (resolved):** the About portrait is saved at
  `public/images/portrait.png`. Use it in place of the export's expiring
  Google URL.
- **Portrait crop:** the export's centred crop cuts off the top of the head
  at 1440px. Keep it, or anchor the crop to the top? (The export's own image
  link no longer loads, so there is nothing to compare it with.)
- **Hero thread animation:** the export mentions a "scroll-linked hero
  thread" but doesn't implement it. Build it later, or keep it static?
- **Case study ending:** the bottom of the Lumière Couture design didn't load
  in the Stitch preview. Is there a results, next-project or contact section?
- **Case study route:** confirm `/work/lumiere-couture`.
- **Form states:** no error/success colours are defined; only needed if a
  form is added.
- **Tooling:** confirm Prettier with the Tailwind plugin, and Conventional
  Commits.

## Architecture Decisions

- **Static site, no backend, database or auth.** It's a public portfolio with
  no user data or editable content, so static generation gives the best speed
  and simplest hosting.
- **Content lives in typed files in `data/`, not a CMS.** I'm the only editor
  and content changes rarely; typed files catch mistakes at build time.
- **Custom components, no shadcn/ui.** The editorial design is highly custom,
  so a component library would need overriding everywhere.
- **Tailwind v4 tokens keep the Stitch names** (`bone`, `ink`,
  `dark-surface`, `display-hero`). Class names from the export keep working,
  and the code matches the design file.
- **Shared chrome in `app/layout.tsx`; section links use `/#section`.** Every
  future page gets the nav, and links work from any page.
- **Reusable `components/ui/` with no page copy.** More pages will be
  converted from Stitch, and they should reuse existing components.
- **Only Lumière Couture gets an internal case study.** Other projects link
  out to their live sites or GitHub.
- **Hosting on Vercel.** The current site already runs there, and each branch
  gets a preview link.

## Session Notes

- Read `AGENTS.md`, `overview.md`, `UI Context.md`, `Code Standards.md`,
  `Architecture Context.md` and `AI Workflow Rules.md` before starting.
- The design source for the home page is `stitch/home.html`; the hero image
  is already at `public/images/hero.png`.
- Work one unit at a time, stop for my OK after each, and suggest a commit
  message instead of committing.
- Defaults for later units (proposed with the plan): the hero tile settles
  flat when the cursor leaves the window; the headline stays static; the
  portrait is `portrait.png`; the case study links to
  `/work/lumiere-couture`.
- Tailwind v4 differs from the export's v3: `leading-*` and `tracking-*`
  carry into `md:` text sizes. In the export the `md:` size wins, so where it
  has `leading-none` or `tracking-tight` beside a `md:text-*` class, reset or
  scope them.
- Spacing tokens also drive `max-w-*`. `--max-width-xl` is restored in
  `globals.css`; check any other `max-w-<spacing name>` before using it.
- In vertical writing mode, v4 `px-*`/`py-*` rotate with the text. Use
  `pl/pr/pt/pb` to match the export.
- Phase 2: remove `prefetch: false` from the Lumière Couture link in
  `data/projects.ts` once the case study page exists.
