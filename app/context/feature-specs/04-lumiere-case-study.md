# Feature Spec: Lumière Couture Case Study — Desktop

## Source

- Design: `stitch/lumiere-case-study.html` (Google Stitch export of the
  desktop "Lumière Couture — UX Case Study" screen). This is the visual
  source of truth.
- Images: the case-study screenshots and mockups, saved in
  `public/images/lumiere-couture/`. Use only these local files. Never
  hotlink images from Stitch, Google or any other external URL.
- Target: a new route at `/work/lumiere-couture`
  (`app/work/lumiere-couture/page.tsx`).
- Phase: Phase 2 in `progress-tracker.md`.

## Before You Start

Read these files first:
`AGENTS.md`, `overview.md`, `UI Context.md`, `Code Standards.md`,
`Architecture Context.md`, `AI Workflow Rules.md`, `progress-tracker.md` and
`feature-specs/01-home.md`.

The home page is finished. Build this page mostly from the existing
`components/ui/` and `components/layout/` pieces, and only add what the case
study genuinely needs.

## Scope

Build the desktop case study page in this section order (confirm it against
the export):

1. **Case-study nav:** the shared Header with a case-study variant:
   "← All projects" (to `/#selected-work`), Overview, Process, Design (anchors
   on this page) and "Get in touch" (to `/#contact`). Shared KA monogram and
   AvailabilityTab.
2. **Hero:** "07 / UX Case Study" label, giant "Lumière Couture" title with
   the thread, the one-line summary, and three highlight cards (STYL Now,
   Product Detail, Basket Checkout).
3. **Overview** (`#overview`): the brand and my role as sole UX designer,
   working with the co-founders, from mobile to desktop.
4. **Problem & Solution:** the statement plus the two cards ("Cluttered
   storefronts break the luxury mood" and "Editorial pacing from mobile to
   desktop").
5. **Process** (`#process`): five steps on the thread (Empathize, Define,
   Ideate, Design, Prototype).
6. **Wireframes & UI** (`#design`): the statement, the three chips, the
   5-section wireframe flow, the desktop screens in browser frames (with URL
   bar and captions) and the mobile screens in phone frames.
7. **Closing section:** whatever the export contains after Wireframes & UI
   (e.g. results, next project, or the shared Contact section and Footer).
   Report what's there before building it.

Also in scope:

- Update the Lumière Couture project in `data/projects.ts` so its "Read case
  study" link points to `/work/lumiere-couture` (the export uses a
  placeholder `.html` path).
- Page metadata: title, description and Open Graph image.

Out of scope: tablet and mobile layouts, other case studies, new content
that isn't in the export, and replacing placeholder content.

## Rules

- **Breakpoints.** The Stitch desktop export uses `md:` for its desktop
  values. Translate them to the project's desktop breakpoint as recorded in
  `UI Context.md` / `Code Standards.md` (the mapping approved during the
  tablet work), so this page switches layouts at the same widths as the home
  page.
- **Desktop only for now.** Keep the export's smaller-screen classes, but
  don't design or adjust tablet or mobile layouts. Below the desktop
  breakpoint, nothing should overflow or break. Note any small-screen issues
  under Open Questions for a later mobile/tablet spec.
- **Reuse first.** Use the existing `Section`, `DisplayHeading`, `Statement`,
  `Card`, `Badge`, `Chip`, `MonoLabel`, `Button` and `EditorialLink`. Extend a
  component with a new variant or prop rather than copying it.
- **New reusable pieces** go in `components/ui/` and are added to
  `components/ui/README.md`. Likely candidates: `BrowserFrame` (URL bar +
  "Scroll" label + caption), `PhoneFrame`, `ProcessSteps` (steps on the
  thread) and `CaseStudyNav` links (as data passed to the Header). Build them
  generically, so the next case study can reuse them.
- **Page-specific sections** go in `components/sections/lumiere-couture/`.
- **Content in data.** Put all case-study copy, steps, screens and image
  paths in `data/case-studies/lumiere-couture.ts`, typed with a reusable
  `CaseStudy` type in the same folder (or `types/`), so future case studies
  fill in the same shape.
- **Images.** Use `next/image` with real dimensions, descriptive `alt` text
  for each screen (e.g. "Lumière Couture product detail page on desktop"),
  and lazy loading for everything below the hero. Size them close to how
  they're displayed; these screenshots are the heaviest part of the page.
- **Thread and motion.** Reuse the existing thread SVG approach and motion
  classes. Keep any thread animation static, as on the home page.
- If the export references an image you don't have locally, stop and list the
  missing files. Don't substitute or hotlink.

## Steps

1. Read `stitch/lumiere-case-study.html` and give me:
   - the full section list, including the closing section;
   - the list of images it uses, and whether each one exists in
     `public/images/lumiere-couture/`;
   - which existing components you'll reuse, which you'll extend, and which
     new ones you'll create;
   - a proposed split into units, for example:
     1. Data, types, route, metadata and the case-study nav;
     2. New ui components (`BrowserFrame`, `PhoneFrame`, `ProcessSteps`);
     3. Hero;
     4. Overview, and Problem & Solution;
     5. Process;
     6. Wireframes & UI;
     7. Closing section, page polish, and the `data/projects.ts` link.
   Wait for my OK.
2. Build one unit at a time, following `AI Workflow Rules.md`.
3. When each unit is done, run every check in "Check when done" below,
   update `progress-tracker.md`, give me a short summary and a suggested
   commit message, and wait for my OK before the next unit.

## Check When Done

Report each item as pass or fail in your summary.

### Automated checks

- [ ] `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass with
      zero errors, and both `/` and `/work/lumiere-couture` are static (○)
      routes.
- [ ] No hardcoded hex values, placeholder comments, `any` or `@ts-ignore`
      (same searches as in `feature-specs/01-home.md`).
- [ ] No external image URLs:
      `grep -rnE "https?://[^\"']+\.(png|jpe?g|webp|avif|gif)" app components data`
      returns nothing.

### Visual match

Run `npm run dev` and compare with `stitch/lumiere-case-study.html` side by
side:

- [ ] At 1440px, layout, spacing, type sizes, colours, borders, radii and
      section backgrounds match the export for every section in the unit.
- [ ] Images show the right screen, at the right size and crop, with no
      layout shift.
- [ ] The thread lines and process nodes sit in the right places.
- [ ] Below the desktop breakpoint, nothing overflows horizontally or breaks
      (not checked against a design yet).

### Behaviour

- [ ] "← All projects" goes to `/#selected-work` and lands on the Selected
      Work section of the home page.
- [ ] Overview, Process and Design scroll to their sections on this page;
      "Get in touch" goes to the contact section.
- [ ] The home page's "Read case study" link opens `/work/lumiere-couture`.
- [ ] Hover states and reduced motion behave as on the home page; Tab reaches
      every link in order with a visible focus style.
- [ ] The browser console shows no errors or hydration warnings.

### Reuse and code quality

- [ ] No existing component was copied; new reusable pieces are generic and
      documented in `components/ui/README.md`.
- [ ] All copy and image paths come from `data/case-studies/lumiere-couture.ts`.
- [ ] The home page still looks and works exactly as before.
- [ ] No invariant in `Architecture Context.md` was broken.

### Final unit only

- [ ] The whole page matches `stitch/lumiere-case-study.html` top to bottom
      at 1440px.
- [ ] Lighthouse desktop scores are 90+ in all four categories (pay
      attention to image weight). Report the scores.
- [ ] Metadata is set: title, description and Open Graph image.
- [ ] `Architecture Context.md`, `UI Context.md` and `overview.md` changes are
      proposed for anything new (the route, new components, the `CaseStudy`
      data shape). Wait for my OK before editing them.

## Done When

All Phase 2 units are marked complete in `progress-tracker.md`, every check
above passes on the final unit, and I've confirmed the page matches the
design.