# Feature Spec: Lumière Couture Case Study — Tablet

## Source

- Tablet design: `stitch/lumiere-case-study-tablet.html` (Google Stitch
  export of the tablet Lumière Couture case study screen). This is the visual
  source of truth for the tablet range.
- Mobile design: `stitch/lumiere-case-study-mobile.html`. Finished; must not
  change.
- Desktop design: `stitch/lumiere-case-study.html`. Finished; must not
  change.
- Images: `public/images/lumiere-couture/`. Local files only; never hotlink.
- Target: the existing case study page (`app/work/lumiere-couture/page.tsx`
  and its sections, components and data). No new page.
- Phase: add this to Phase 2 in `progress-tracker.md` as "Lumière Couture —
  tablet match".

## Before You Start

Read these files first:
`AGENTS.md`, `project-overview.md`, `ui-context.md`, `code-standards.md`,
`architecture.md`, `ai-workflow-rules.md`, `progress-tracker.md`,
`feature-specs/04-lumiere-case-study.md`,
`feature-specs/05-lumiere-couture-mobile.md` and
`feature-specs/03-home-tablet.md`.

The home page already has a finished tablet layout. Reuse its breakpoint
mapping and tablet patterns (nav, type sizes, spacing, column layouts) so
both pages feel like one site on a tablet.

## Scope

Make the case study match the tablet wireframe across the tablet range,
section by section, without changing anything on mobile or desktop.

Out of scope: any mobile or desktop change, changes to the home page, new
content that isn't in the tablet export, and replacing placeholder content.

## Breakpoints

- Use the breakpoint mapping already recorded in `ui-context.md` /
  `code-standards.md` from the home tablet work (e.g. mobile below 768px,
  tablet from 768px to the desktop breakpoint, desktop from the desktop
  breakpoint up). Don't introduce a new mapping.
- Check the width the tablet export was designed at, and report it.
- If this page genuinely can't fit that mapping, explain why and propose a
  change. Wait for my OK; don't change it on your own.

## Rules

- **Mobile and desktop are locked.** Below 768px and at the desktop
  breakpoint and above, the page must look and behave exactly as it does now.
  Add tablet styles with the tablet-range classes from the mapping. Don't
  edit unprefixed (mobile) or desktop-breakpoint classes, except to move a
  value when the mapping requires it, keeping the result identical.
- **Same components, different classes.** Adapt the existing sections and
  `ui/` components (including `BrowserFrame`, `PhoneFrame` and
  `ProcessSteps`) with responsive classes. No separate tablet copies and no
  duplicated markup.
- **Shared components affect the home page.** If you change a shared `ui/` or
  `layout/` component, check the home page at mobile, tablet and desktop
  widths too.
- **Content stays in `data/`.** If the tablet design uses different text,
  screenshots or ordering, add optional fields to
  `data/case-studies/lumiere-couture.ts` and the `CaseStudy` type. Don't
  hard-code it.
- **Images on tablet.** Update each `next/image` `sizes` value so tablets get
  appropriately sized screenshots, not the largest desktop versions. If the
  tablet design needs different crops or images, ask me for the files.
- **Tablets are touch screens.** Nothing important may depend on hover. Any
  interaction approved for mobile (e.g. a swipeable row) must also behave
  well on tablet, or switch cleanly to the tablet layout.
- **New interactions need approval.** If the tablet design adds behaviour
  that mobile and desktop don't have, describe it and wait for my OK.
- If the tablet export disagrees with the mobile or desktop export on content
  (not just layout), ask me which is right. Don't pick one.

## Steps

1. Compare `stitch/lumiere-case-study-tablet.html` with the current page at
   the tablet design width and give me:
   - the export's design width, and confirmation that the existing
     breakpoint mapping fits (or why it doesn't);
   - a section-by-section difference report: what changes on tablet
     (columns, screenshot grid, process steps layout, spacing, type,
     hidden/added elements, content) and which files you'll touch;
   - which home-page tablet patterns you'll reuse;
   - anything that seems to need new behaviour or new image files;
   - a proposed split into units (e.g. Nav and Hero → Overview, and Problem
     & Solution → Process → Wireframes & UI → Closing section and polish).
   Wait for my OK.
2. Build one unit at a time, following `ai-workflow-rules.md`.
3. When each unit is done, run every check in "Check when done" below,
   update `progress-tracker.md`, give me a short summary and a suggested
   commit message, and wait for my OK before the next unit.

## Check When Done

Report each item as pass or fail in your summary.

### Automated checks

- [ ] `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass with
      zero errors, and `/` and `/work/lumiere-couture` are static (○) routes.
- [ ] No hardcoded hex values, placeholder comments, `any`, `@ts-ignore` or
      external image URLs (same searches as in
      `feature-specs/04-lumiere-case-study.md`).

### Tablet match

- [ ] At the export's design width, layout, columns, spacing, type sizes,
      colours, borders and radii match `stitch/lumiere-case-study-tablet.html`
      for every section in the unit.
- [ ] The screenshot grid (browser and phone frames) is laid out as in the
      tablet design, with images readable and not squashed or cut off.
- [ ] The process steps and thread read correctly at tablet width.
- [ ] Nothing overflows horizontally or overlaps across the tablet range:
      check at 768px, 834px, 1024px and just below the desktop breakpoint.
- [ ] Portrait and landscape both work (e.g. 768×1024 and 1024×768).
- [ ] Tap targets are at least 44×44px.

### Mobile, desktop and home page unchanged

- [ ] At 375px the sections in this unit look exactly as before (compare with
      `stitch/lumiere-case-study-mobile.html`).
- [ ] At 1440px they look exactly as before (compare with
      `stitch/lumiere-case-study.html`).
- [ ] At the desktop breakpoint itself the layout switches cleanly to desktop.
- [ ] The home page looks and works exactly as before at 375px, tablet width
      and 1440px.

### Behaviour

- [ ] "← All projects", the in-page links (Overview, Process, Design) and
      "Get in touch" all work on tablet.
- [ ] Nothing important depends on hover; reduced motion still turns
      animations off; the console shows no errors or hydration warnings.

### Final unit only

- [ ] The whole page matches `stitch/lumiere-case-study-tablet.html` at its
      design width, `stitch/lumiere-case-study-mobile.html` at 375px and
      `stitch/lumiere-case-study.html` at 1440px.
- [ ] Lighthouse mobile and desktop scores are still 90+ in all four
      categories. Report the scores.
- [ ] Any new tablet pattern is documented in `components/ui/README.md`, and
      changes to `ui-context.md` are proposed if needed. Wait for my OK
      before editing context files.

## Done When

The "Lumière Couture — tablet match" item is marked complete in
`progress-tracker.md`, every check above passes on the final unit, and I've
confirmed the page matches all three designs.