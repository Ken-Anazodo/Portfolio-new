# Feature Spec: Home Page — Mobile

## Source

- Mobile design: `stitch/home-mobile.html` (Google Stitch export of the
  mobile home wireframe). This is the visual source of truth below the `md`
  breakpoint (768px).
- Desktop design: `stitch/home.html`. The desktop page is finished and must
  not change.
- Target: the existing home page (`app/page.tsx` and its sections,
  components and data). No new page.
- Phase: Unit 14 ("Mobile match") in `progress-tracker.md`, including the
  mobile issues already noted there (the INTERFACE overflow in How I Work and
  the "Get in touch" wrap).

## Before You Start

Read these files first:
`AGENTS.md`, `overview.md`, `UI Context.md`, `Code Standards.md`,
`Architecture Context.md`, `AI Workflow Rules.md`, `progress-tracker.md` and
`feature-specs/01-home.md`.

## Scope

Make the home page match the mobile wireframe below 768px, section by
section, without changing anything at 768px and above.

Out of scope: any desktop change, the Lumière Couture case study, new
sections or content that isn't in the mobile export, and replacing
placeholder content.

## Rules

- **Desktop is locked.** At 768px and wider the page must look and behave
  exactly as it does now. Tailwind is mobile-first: unprefixed classes apply
  to every width, so when you change an unprefixed class for mobile, add the
  matching `md:` class that keeps the current desktop value.
- **Same components, different classes.** Adapt the existing sections and
  `ui/` components with responsive classes. Don't create separate mobile
  copies of sections or duplicate markup. If the mobile design hides
  something, use `hidden md:block` (or similar). If it shows something that
  exists only on mobile, add it with `md:hidden`.
- **Content stays in `data/`.** If the mobile design uses different or
  shorter text, add an optional field (e.g. `shortLabel`) to the data and its
  type. Don't hard-code it in the component.
- **New interactions need approval.** If the mobile design adds behaviour the
  desktop doesn't have (e.g. a menu button that opens the nav), describe it
  and wait for my OK before building it. It must be a small client component
  that respects reduced motion, closes with Escape, and is keyboard
  accessible.
- **Match the export's design width.** Check the width the mobile export was
  designed at (e.g. 375px or 390px) and compare at that width.
- If the mobile export and the desktop export disagree on content (not just
  layout), ask me which is right. Don't pick one.

## Steps

1. Compare `stitch/home-mobile.html` with the current home page and give me
   a section-by-section difference report: for each section, what changes on
   mobile (layout, spacing, type, hidden/added elements, content) and which
   files you'll touch. Include the issues already noted under Unit 14. Note
   anything in the mobile export that seems to need new behaviour. Then
   propose how to split the work into units (e.g. Header and Hero → Intro and
   How I Work → Capabilities and Selected Work → About to Contact). Wait for
   my OK.
2. Build one unit at a time, following `AI Workflow Rules.md`.
3. When each unit is done, run every check in "Check when done" below,
   update `progress-tracker.md`, give me a short summary and a suggested
   commit message, and wait for my OK before the next unit.

## Check When Done

Report each item as pass or fail in your summary.

### Automated checks

- [ ] `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass with
      zero errors, and `/` is still a static (○) route.
- [ ] No hardcoded hex values, placeholder comments, `any` or `@ts-ignore`
      (same searches as in `feature-specs/01-home.md`).

### Mobile match

Compare with `stitch/home-mobile.html` side by side at its design width:

- [ ] Layout, spacing, type sizes, colours, borders and radii match the
      mobile export for every section in the unit.
- [ ] Nothing overflows horizontally at 320px, 375px or 390px (no sideways
      scroll on the page).
- [ ] The issues listed under Unit 14 in `progress-tracker.md` are fixed, or
      the mobile design shows they should look different.
- [ ] Tap targets (links, buttons) are at least 44×44px.

### Desktop unchanged

- [ ] At 1440px the sections in this unit look exactly as they did before
      this unit (compare with `stitch/home.html`).
- [ ] At 768px (tablet) nothing overlaps, overflows or looks broken.

### Behaviour

- [ ] Every link still goes to the right place on mobile, including the
      `/#section` anchors.
- [ ] Hover-only effects don't hide anything on touch screens, and reduced
      motion still turns animations off.
- [ ] Any approved mobile-only interaction works with touch, keyboard and
      Escape, and the browser console shows no errors or hydration warnings.

### Final unit only

- [ ] The whole page matches `stitch/home-mobile.html` top to bottom at its
      design width, and `stitch/home.html` at 1440px.
- [ ] Lighthouse mobile scores are 90+ in all four categories. Report the
      scores.

## Done When

Unit 14 is marked complete in `progress-tracker.md`, every check above passes
on the final unit, and I've confirmed the page matches both designs.