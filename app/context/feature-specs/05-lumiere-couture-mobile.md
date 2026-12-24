# Feature Spec: Lumière Couture Case Study — Mobile

## Source

- Mobile design: `stitch/lumiere-case-study-mobile.html` (Google Stitch
  export of the mobile Lumière Couture case study screen). This is the visual
  source of truth below 768px.
- Desktop design: `stitch/lumiere-case-study.html`. The desktop page is
  finished and must not change.
- Images: `public/images/lumiere-couture/`. Local files only; never hotlink.
- Target: the existing case study page (`app/work/lumiere-couture/page.tsx`
  and its sections, components and data). No new page.
- Phase: add this to Phase 2 in `progress-tracker.md` as "Lumière Couture —
  mobile match".

## Before You Start

Read these files first:
`AGENTS.md`, `project-overview.md`, `ui-context.md`, `code-standards.md`,
`architecture.md`, `ai-workflow-rules.md`, `progress-tracker.md`,
`feature-specs/04-lumiere-case-study.md` and `feature-specs/02-home-mobile.md`.

The home page already has a finished mobile layout. Reuse the patterns it set
(mobile nav, type sizes, spacing, stacking) so both pages feel like one site
on a phone.

## Scope

Make the case study match the mobile wireframe below 768px, section by
section, without changing anything at the desktop breakpoint and above.

Out of scope: any desktop change, a designed tablet layout (there's no tablet
design for this page yet), changes to the home page, new content that isn't
in the mobile export, and replacing placeholder content.

## Rules

- **Desktop is locked.** At the desktop breakpoint recorded in
  `ui-context.md` and above, the page must look and behave exactly as it does
  now. Tailwind is mobile-first: when you change an unprefixed class for
  mobile, make sure the desktop value is still set by the desktop-breakpoint
  class.
- **Tablet range.** Between 768px and the desktop breakpoint there's no
  design yet. Currently that range probably falls back to the unprefixed
  (mobile) classes, so mobile changes may show there too. That's acceptable,
  but at 768px and 1024px nothing may overflow, overlap or look broken. Note
  anything awkward under Open Questions for a future tablet spec. Don't
  design a tablet layout.
- **Same components, different classes.** Adapt the existing sections and
  `ui/` components (including `BrowserFrame`, `PhoneFrame` and
  `ProcessSteps`) with responsive classes. No separate mobile copies and no
  duplicated markup. Hide or show elements with breakpoint classes.
- **Reuse the home page's mobile patterns**: the mobile Header and nav
  behaviour, the `-mobile` type sizes and section spacing. If the case-study
  nav needs something the home page's mobile nav doesn't have, describe it
  and wait for my OK.
- **Content stays in `data/`.** If the mobile design uses shorter text,
  different screenshots or a different order, add optional fields to
  `data/case-studies/lumiere-couture.ts` and the `CaseStudy` type. Don't
  hard-code it.
- **Images on mobile.** Give every `next/image` a correct `sizes` value so
  phones download small versions, not the desktop-size screenshots. If the
  mobile design uses different crops or images, ask me for the files rather
  than cropping with CSS tricks.
- **New interactions need approval.** If the mobile design adds behaviour the
  desktop doesn't have (e.g. a horizontally swipeable row of screens, or a
  collapsible section), describe it and wait for my OK. Any approved
  interaction must work with touch and keyboard and respect reduced motion.
- If the mobile export and the desktop export disagree on content (not just
  layout), ask me which is right. Don't pick one.

## Steps

1. Compare `stitch/lumiere-case-study-mobile.html` with the current page and
   give me:
   - the export's design width;
   - a section-by-section difference report: what changes on mobile
     (layout, stacking, spacing, type, hidden/added elements, content,
     screenshot layout) and which files you'll touch;
   - which home-page mobile patterns you'll reuse;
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
      external image URLs (the hex and placeholder
      searches are in `feature-specs/01-home.md`, the external image URL
      search is in `feature-specs/04-lumiere-case-study.md`; the `any` /
      `@ts-ignore` search must skip the docs in `app/context`, since they
      mention `@ts-ignore` themselves):
      `grep -rnE ":\s*any\b|@ts-ignore" --include="*.ts" --include="*.tsx" components app lib data`
      returns nothing.

### Mobile match

Compare with `stitch/lumiere-case-study-mobile.html` side by side at its
design width:

- [ ] Layout, spacing, type sizes, colours, borders and radii match the
      mobile export for every section in the unit.
- [ ] The screenshots (browser and phone frames) are laid out as in the
      mobile design, readable, and not squashed or cut off.
- [ ] The process steps and thread read correctly on a narrow screen.
- [ ] Nothing overflows horizontally at 320px, 375px or 390px (no sideways
      scroll on the page, except any approved swipeable row).
- [ ] Tap targets are at least 44×44px.

### Desktop and home page unchanged

- [ ] At 1440px the sections in this unit look exactly as before (compare
      with `stitch/lumiere-case-study.html`).
- [ ] At 768px and 1024px nothing overlaps, overflows or looks broken.
- [ ] The home page looks and works exactly as before at 375px and 1440px
      (shared components weren't changed in a way that affects it).

### Behaviour

- [ ] "← All projects", the in-page links (Overview, Process, Design) and
      "Get in touch" all work on mobile.
- [ ] Nothing important depends on hover; reduced motion still turns
      animations off; the console shows no errors or hydration warnings.
- [ ] Any approved mobile-only interaction works with touch, keyboard and
      Escape.

### Final unit only

- [ ] The whole page matches `stitch/lumiere-case-study-mobile.html` top to
      bottom at its design width, and `stitch/lumiere-case-study.html` at
      1440px.
- [ ] Lighthouse mobile scores are 90+ in all four categories (watch image
      weight and `sizes`). Report the scores.
- [ ] Any new mobile pattern is documented in `components/ui/README.md`, and
      changes to `ui-context.md` are proposed if needed. Wait for my OK
      before editing context files.

## Done When

The "Lumière Couture — mobile match" item is marked complete in
`progress-tracker.md`, every check above passes on the final unit, and I've
confirmed the page matches both designs.