# Feature Spec: Home Page

## Source

- Design: `stitch/home.html` (Google Stitch export). This is the visual
  source of truth.
- Images: `public/images/hero.png` (hero tile) and
  `public/images/portrait.png` (About portrait).
- Target: `app/page.tsx`, plus the shared layout in `app/layout.tsx`.
- Phase: Phase 1 in `progress-tracker.md`.

## Before You Start

Read these files first:
`AGENTS.md`, `overview.md`, `UI Context.md`, `Code Standards.md`,
`Architecture Context.md`, `AI Workflow Rules.md` and `progress-tracker.md`.

## Scope

Convert the whole home page from the Stitch export into Next.js, in this
section order: Header (fixed nav), AvailabilityTab, Hero, Intro, How I Work,
Capabilities, Selected Work (7 projects), About, Working Together, Imprint,
Contact (with Footer). Build the reusable component library along the way.

Out of scope for this spec: the Lumière Couture case study page, the
scroll-linked hero thread animation, replacing any placeholder content, and
matching the mobile wireframe.

**Mobile:** the mobile wireframe hasn't been exported yet. Keep the responsive
classes that are already in `stitch/home.html` (the `-mobile` type sizes and
the `md:` / `lg:` breakpoints) exactly as they are, but don't design, adjust
or add any mobile-specific layout. Matching the mobile wireframe will be its
own unit once I export it.

## Steps

1. Give me a short plan for the whole of Phase 1: the file tree you'll end up
   with, and confirm or adjust the 13 units listed under "Next Up" in
   `progress-tracker.md`. Wait for my OK.
2. Build one unit at a time, starting with Unit 1, following
   `AI Workflow Rules.md`. Match the Stitch export exactly.
3. When each unit is done, run every check in "Check when done" below that
   applies to it and fix anything that fails. Update `progress-tracker.md`,
   then give me a short summary and a suggested commit message. Stop and wait
   for my OK before starting the next unit.

## Check When Done

Run these after every unit. Report each one as pass or fail in your summary,
with details for any failure.

### Automated checks

- [ ] `npx tsc --noEmit` passes with zero errors.
- [ ] `npm run lint` passes with zero errors and zero warnings.
- [ ] `npm run build` passes, and the build output shows `/` as a static
      (○) route.
- [ ] No hardcoded hex colours in components:
      `grep -rnE "#[0-9a-fA-F]{3,8}\b" components app --include="*.tsx"`
      returns nothing (hex values belong only in `globals.css`).
- [ ] No placeholder comments left behind:
      `grep -rnE "rest of|same as above|TODO" components app lib data`
      returns nothing unexpected.
- [ ] No `any` or `@ts-ignore`:
      `grep -rnE ":\s*any\b|@ts-ignore" --include="*.ts" --include="*.tsx" components app lib data`
      returns nothing (the docs in `app/context` mention `@ts-ignore`, so
      the search is limited to source files).

### Visual match

Run `npm run dev` and compare the built section with `stitch/home.html`
opened in a browser, side by side:

- [ ] Desktop (1440px wide): layout, spacing, font sizes, colours, borders and
      radii match the export.
- [ ] Mobile (375px wide): the export's responsive classes are carried over
      unchanged, and nothing overflows horizontally or breaks. (Not checked
      against a mobile design yet.)
- [ ] Fonts render as Archivo (display), Inter Tight (text) and IBM Plex Mono
      (labels), not a fallback font.
- [ ] Images load from `public/images/`, at the right size and crop, with no
      layout shift.
- [ ] The thread SVGs and line-art icons appear in the right place and colour.

### Behaviour

- [ ] Every link in the unit goes to the right place: nav and footer links
      scroll to their sections (`/#capabilities`, `/#selected-work`,
      `/#about`, `/#contact`, `/#hero`); external links open in a new tab;
      "Email me" opens a pre-addressed email.
- [ ] Hover states work: link underline wipe, arrow nudge, button scale,
      border colour changes.
- [ ] Hero tile (Unit 4): tilts with the cursor and stops tilting when the
      cursor leaves or reduced motion is on.
- [ ] With "reduce motion" turned on in the OS, reveal and tilt animations are
      off and all content is still visible.
- [ ] Keyboard: Tab reaches every link and button in order, with a visible
      focus style.

### Code quality

- [ ] The browser console shows no errors or hydration warnings.
- [ ] Components follow `Code Standards.md`: typed props, content from
      `data/`, tokens only, `cn()` for classes, `"use client"` only where
      needed.
- [ ] No invariant in `Architecture Context.md` was broken.
- [ ] New reusable components are listed in `components/ui/README.md`.

### Final unit only (Unit 13: page polish)

- [ ] The whole page matches `stitch/home.html` top to bottom at 1440px, and
      nothing breaks at 375px.
- [ ] Lighthouse (in Chrome DevTools, against `npm run build && npm run
      start`) scores 90+ for Performance, Accessibility, Best Practices and
      SEO on mobile and desktop. Report the four scores.
- [ ] Metadata is set: page title, description and Open Graph image.
- [ ] Every placeholder still on the page is listed under Open Questions in
      `progress-tracker.md`.

## Done When

All 13 units are marked complete in `progress-tracker.md`, every check above
passes on the final unit, and I've confirmed the page matches the design.