# Feature Spec: Home Page — Tablet

## Source

- Tablet design: `stitch/home-tablet.html` (Google Stitch export of the
  tablet home wireframe). This is the visual source of truth for the tablet
  range.
- Mobile design: `stitch/home-mobile.html`. Finished; must not change.
- Desktop design: `stitch/home.html`. Finished; must not change.
- Target: the existing home page (`app/page.tsx` and its sections,
  components and data). No new page.
- Phase: add this as Unit 15 ("Tablet match") in `progress-tracker.md`.

## Before You Start

Read these files first:
`AGENTS.md`, `overview.md`, `UI Context.md`, `Code Standards.md`,
`Architecture Context.md`, `AI Workflow Rules.md`, `progress-tracker.md`,
`feature-specs/01-home.md` and `feature-specs/02-home-mobile.md`.

## Scope

Make the home page match the tablet wireframe across the tablet range,
section by section, without changing anything on mobile or desktop.

Out of scope: any mobile or desktop change, the Lumière Couture case study,
new sections or content that isn't in the tablet export, and replacing
placeholder content.

## Breakpoints

Today the code has two layouts. Mobile uses the classes with no prefix, and
desktop values mostly start at `md:` (768px), with some at `lg:` (1024px).
Tablet needs its own range between them, which means some desktop values
will move to a higher breakpoint.

- First, check the width the tablet export was designed at (e.g. 768px,
  834px or 1024px).
- Then propose the breakpoint mapping. A likely default:
  - mobile: below 768px (no prefix): **locked**;
  - tablet: 768px–1279px (`md:`), matching the tablet export;
  - desktop: 1280px and up (`xl:`): **locked**, matching `stitch/home.html`.
- If desktop needs to start at a different width, say so and explain why.
- Wait for my OK on the mapping before changing any code.

## Rules

- **Mobile and desktop are locked.** Below the tablet range, and at the
  desktop breakpoint and above, the page must look and behave exactly as it
  does now. When you move a desktop value from `md:` to `xl:` (or similar),
  the desktop result must stay identical.
- **Same components, different classes.** Adapt the existing sections and
  `ui/` components with responsive classes. No separate tablet copies of
  sections and no duplicated markup. Use `hidden` / `block` with breakpoint
  prefixes to show or hide elements.
- **Content stays in `data/`.** If the tablet design uses different text, add
  an optional field to the data and its type. Don't hard-code it.
- **New interactions need approval.** If the tablet design adds behaviour that
  mobile and desktop don't have, describe it and wait for my OK before
  building it.
- **Tablets are touch screens.** Nothing important may depend on hover, and
  the hero tile tilt (which follows a mouse cursor) must not misbehave on
  touch.
- If the tablet export disagrees with the mobile or desktop export on content
  (not just layout), ask me which is right. Don't pick one.

## Steps

1. Compare `stitch/home-tablet.html` with the current home page at the
   tablet design width and give me:
   - the export's design width and your proposed breakpoint mapping;
   - a section-by-section difference report: for each section, what changes
     on tablet (layout, columns, spacing, type, hidden/added elements,
     content) and which files you'll touch;
   - anything that seems to need new behaviour;
   - a proposed split into units (e.g. Header and Hero → Intro and How I
     Work → Capabilities and Selected Work → About to Contact).
   Wait for my OK.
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

### Tablet match

- [ ] At the export's design width, layout, columns, spacing, type sizes,
      colours, borders and radii match `stitch/home-tablet.html` for every
      section in the unit.
- [ ] Nothing overflows horizontally or overlaps anywhere across the tablet
      range: check at 768px, 834px, 1024px and just below the desktop
      breakpoint (e.g. 1279px).
- [ ] Portrait and landscape both work (e.g. 768×1024 and 1024×768).
- [ ] Tap targets are at least 44×44px.

### Mobile and desktop unchanged

- [ ] At 375px the sections in this unit look exactly as they did before
      (compare with `stitch/home-mobile.html`).
- [ ] At 1440px they look exactly as they did before (compare with
      `stitch/home.html`).
- [ ] At the desktop breakpoint itself (e.g. 1280px) the layout switches
      cleanly to desktop with nothing broken.

### Behaviour

- [ ] Every link still goes to the right place, including the `/#section`
      anchors.
- [ ] Nothing depends on hover; the hero tile doesn't jump or stick on touch;
      reduced motion still turns animations off.
- [ ] The browser console shows no errors or hydration warnings.

### Final unit only

- [ ] The whole page matches `stitch/home-tablet.html` at its design width,
      `stitch/home-mobile.html` at 375px and `stitch/home.html` at 1440px.
- [ ] Lighthouse mobile and desktop scores are still 90+ in all four
      categories. Report the scores.
- [ ] `UI Context.md` and `Code Standards.md` changes are proposed for the
      new breakpoint mapping (e.g. "tablet = `md:`, desktop = `xl:`"), so
      future pages follow it. Wait for my OK before editing them.

## Done When

Unit 15 is marked complete in `progress-tracker.md`, every check above passes
on the final unit, and I've confirmed the page matches all three designs.