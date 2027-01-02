# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- Complete: Phase 2, Lumière Couture case study, desktop, mobile and tablet (Phase 1,
  the home page in all three layouts, is also complete). Next: Phase 3,
  Launch.

## Current Goal

- Phase 3, Launch (in progress): fill in the placeholders, run the final
  Lighthouse and accessibility pass, then deploy to Vercel and point the
  domain.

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

- **Unit 14, mobile wireframe match (complete):** the home page matches
  `stitch/home-mobile.html` below 768px (designed at 390px), built in four
  units against `feature-specs/02-home-mobile.md`; desktop is unchanged
  (768px and 1440px compared pixel for pixel with the previous commit for
  every section).
  - Unit 1, Header and Hero: `MobileMenu` client component (MENU button and
    full-screen overlay: Escape, CLOSE, link click, focus trap, scroll lock,
    focus returns to MENU, closes if the window grows past `md`),
    `MobileContactPill` (fixed bottom pill), mobile Hero, and the 56px
    display tokens.
  - Unit 2, Intro and How I Work: 84px wordmark, vertical INTERFACE / API /
    DATA diagram (fixes the INTERFACE overflow).
  - Unit 3, Capabilities and Selected Work: stacked cards, straight project
    threads, 72px titles, two mockups per project (`hideOnMobile` in
    `data/projects.ts`), icon in the footer.
  - Unit 4, About to Contact: mobile order and stacked rows in About,
    one-line Working Together titles, no knot thread in Contact, stacked
    Footer with `shortLabel` "Top". The Header wrap and the Contact knot
    issues are fixed too.
  - Menu buttons fix (after Unit 15): MENU and CLOSE were 44px tall
    (`min-h-11`) against the export's 26px. They now use the invisible
    `tap-area-mobile` area instead and match the export (66.2x26 and 74.2x26
    at the same positions at 375 and 390px); the touch area is 52px high.
  - Shared: `tap-area-mobile` and `tap-area-down` classes give 44px tap
    areas without moving the layout. Large display text shrinks below 390px
    so nothing clips. No sideways scroll at 320, 375 or 390px.
  - Lighthouse mobile (local production build): Performance 100,
    Accessibility 100, Best Practices 100, SEO 100.
  - Confirmed by me that the page matches both designs.

- **Unit 15, tablet match (complete)** (`feature-specs/03-home-tablet.md`):
  the home page matches `stitch/home-tablet.html` at 768-1279px, built in two
  units; mobile and desktop are unchanged.
  Mapping approved: mobile below 768px, tablet 768-1279px, desktop `xl:`
  (1280px+); two units.
  - Unit 1, tablet type sizes (done): new
    `display-giant-tablet` (88px) and `wordmark-lg-tablet` (132px) tokens;
    the 220px / 280px sizes now start at `xl:` (`DisplayHeading`, Intro
    wordmark, Contact wordmark). New optional `balanceOnTablet` on text
    mockups (`types/project.ts`, `data/projects.ts`, `ProjectCard`) for
    "Variant picker & live stock state.". Type check, lint and build pass;
    `/` is still static. Browser checks (headless Chrome, dev server): sizes
    correct at 768, 834, 1024 and 1279px (88px / 132px) and 220px / 280px
    from 1280px; no horizontal overflow at 375 to 1440px; no console
    errors; 375px, 1280px and 1440px match the previous code.
  - Unit 2, tablet touch fixes and verification (code done, waiting for
    review): the tap-area classes now also cover 768-1279px (extra 4px
    sideways for narrow links) and are added to the header nav links, the
    header "Get in touch" button and "Download CV"; every link has a tap area
    of at least 44px at 768, 1024, 1279 and 375px. `HeroTile` uses
    `pointermove` and only tilts for a real mouse, so a touch tap no longer
    leaves it tilted (this fixes mobile too). Re-checked: no overflow at 375
    to 1440px, no console output, sizes unchanged, 1280px and 1440px match
    the old code, 375px differs only by the pulsing availability dot.
  - Lighthouse (local production build): Performance 100, Accessibility 100,
    Best Practices 100, SEO 100 on both mobile and desktop.
  - `ui-context.md` and `code-standards.md` updated with the breakpoint
    mapping (tablet = `md:`, desktop = `xl:`), tap-area and pointer rules.
  - Design comparison (headless Chrome, text by text against the exports):
    tablet at 768px and 1024px, desktop at 1280px and 1440px, mobile at
    390px. Size, line height, tracking, weight, colour and font match on all
    matched text. This fixed the tablet tokens: the export's `leading-none`
    and `tracking-tight` win, so `display-giant-tablet` and
    `wordmark-lg-tablet` now use line height 1 and the wordmark tracking is
    -0.025em. Known differences, not from this unit: the About portrait is
    taller or shorter than the export's (its link no longer loads), which
    shifts the About info list and everything below by 64px at 768px; full
    height sections use 100vh where the export uses a fixed 1024px; the "KA"
    monogram box is wider than the export's; below 390px the large text
    shrinks on purpose.
  - Re-compared after the tablet export changed: its project cards now put
    the third mockup at 4 columns and the icon on its own row from 768px.
    `ProjectCard` now uses `xl:col-span-3` / `xl:col-span-1` for the "beside"
    layout (desktop unchanged). Tablet text matches the export again; at
    768px the only height gap left is the 64px About portrait difference.
  - Compared again after the tablet export's About portrait link changed:
    no code change needed. The new link still does not load (Google answers
    with a redirect), so the export shows a 24px empty image where the page
    shows the 320px portrait, a 296px height gap at 768px that is not a
    layout difference. The export's image is `h-auto` (natural ratio, no
    crop) where the page crops to a fixed height; decide this with the
    portrait crop question.
  - Portrait on tablet (decided by me): full image at its natural ratio from
    768px to 1279px (`md:h-auto`), as in the tablet export; the cropped
    320px portrait stays on desktop (`xl:h-80`) and the 288px crop on mobile.
    The About heading is left as the export has it ("About", "/", "Ken" at
    1024px).
  - Confirmed by me that the page matches all three designs.

- **Phase 2, Lumière Couture case study** (`feature-specs/04-lumiere-case-study.md`):
  complete (desktop here, the mobile match is below). Confirmed by me that the
  page matches the desktop design. Plan agreed: seven units (data, route and nav; ui frames;
  Hero; Overview and Problem & Solution; Process; Wireframes & UI; Outcome,
  Next project, Contact and polish). Decided by me: include the Vimeo
  prototype iframe (`loading="lazy"`), build the Outcome section as exported,
  and send the "PlateauMed" Next-project link to `/#selected-work` for now.
  - Unit 1, data, route, metadata and nav (code done, waiting for review):
    `types/case-study.ts` (`CaseStudy`), `data/case-studies/lumiere-couture.ts`
    (all copy, screens and image paths), `app/work/lumiere-couture/page.tsx`
    (metadata and Open Graph, empty `<main>` until the sections arrive),
    `caseStudyNavLinks` in `data/site.ts`, and a small `HeaderNav` client
    component that swaps the header links to the case-study set under
    `/work/` (the `Header` stays in `app/layout.tsx`; the mobile menu gets the
    same links). Type check, lint and build pass; `/` and
    `/work/lumiere-couture` are static. Header at 1440px shows ← ALL
    PROJECTS · OVERVIEW · PROCESS · DESIGN and "Get in touch"; the home
    header HTML is unchanged.
  - Unit 2, ui frames (code done, waiting for review): `BrowserFrame` (URL
    bar, optional window dots, optional scrolling viewport of 540, 600 or
    640px, caption), `PhoneFrame` (bezel with a 520px scrolling screen,
    caption), `ProcessSteps` (steps as an `<ol>` of cards; from 1280px a
    thread with a node per step above them) and `FigureCaption` (shared by
    both frames and the showcase panels in Unit 6). Documented in
    `components/ui/README.md`. The export's `md:` layout switches are `xl:`
    here, so below 1280px steps stack in one column. Scroll areas are
    keyboard-focusable regions. Checked on a temporary preview page (removed)
    at 1440px with the real screenshots: bar, dots, radii, caption, thread
    and node positions match the export's markup. Type check, lint and build
    pass; both routes still static.
  - Unit 3, Hero (code done, waiting for review):
    `components/sections/lumiere-couture/Hero.tsx` (label and summary, giant
    title, thread, three highlight cards, four-item meta row), composed in
    `app/work/lumiere-couture/page.tsx`; copy comes from the data file. Built
    from `Section`, `DisplayHeading` (giant, left-aligned), `Card`, `Badge` and
    `MonoLabel`, which now also renders as `h2`, `dt` and `dd`. The export's
    `md:` switches are `xl:`; the section is `min-h-screen` (the export's
    1024px is Stitch's preview stand-in). Compared with the export at
    1440x1024 in headless Chrome: position, size, font size, line height,
    tracking, colour and weight match for the section, label, summary, title,
    three cards (headings, badges, text), meta list and thread. No horizontal
    overflow at 375, 768 and 1279px; no console output. Below 1280px the
    title and cards use the home page's mobile and tablet type tokens, not the
    export's 32px; the thread is the export's one path at every width (see
    Open Questions).
  - Unit 4, Overview, and Problem & Solution (code done, waiting for
    review): `Overview.tsx` (`#overview`, light) and `ProblemSolution.tsx`
    (`#challenge`, dark, two cards), composed in the page; copy from the data
    file. Built from `Section`, `Statement`, `Card` and `MonoLabel` with no
    new ui components. The export's `md:` two-column switches are `xl:`; the
    `lg:` 4/8 splits are kept. Compared with the export at 1440px in headless
    Chrome: every element's position, size, font size, line height, tracking,
    colour, weight, padding and gap matches. No horizontal overflow at 375,
    768 and 1279px; no console output; the nav "Overview" link targets
    `#overview`.
  - Unit 5, Process (code done, waiting for review): `Process.tsx`
    (`#process`, light): "FROM STUDIO TO FULL WEB EXPERIENCE." heading, label
    and intro, and the five steps through `ProcessSteps`; copy from the data
    file, composed in the page. Compared with the export at 1440px in headless
    Chrome: section, heading lines, label, intro, the five cards and their
    text match exactly (position, size, type, colour). One deliberate
    difference: the thread nodes now sit over each card's centre (x = 166,
    443, 720, 997, 1274px), where the export put them at fixed fractions of
    the width (108, 414, 720, 1026, 1332px) with no relation to the cards; the
    thread curve runs between the first and last node. No horizontal overflow
    at 320 to 1440px (steps stack below 1280px; the heading shrinks below
    768px, so "EXPERIENCE." fits the 40px-margin column at 375px, where the
    export overflowed by 14px); no console output; the nav "Process" link
    targets `#process`.
  - Unit 6, Wireframes & UI (code done, waiting for review):
    `WireframesUI.tsx` (`#design`): label, statement (now an `h2` through the
    new `as` prop on `Statement`), three chips, the 5-step wireframe flow
    (`<ol>` with four sketch types), six desktop screens in `BrowserFrame`s,
    the two device showcases on light panels, five mobile screens in
    `PhoneFrame`s, and the prototype walkthrough (Vimeo iframe,
    `loading="lazy"`, in a `BrowserFrame` without a scroll area, `#prototype`).
    Screens are `next/image` with real dimensions, descriptive alt text and
    lazy loading, served from `public/images/lumiere-couture/`. Compared with
    the export at 1440px in headless Chrome: all 105 boxes and text elements
    in the section (positions, sizes, type, colours, borders, radii) match,
    including the page height; only differences are sub-pixel (the "↕" glyph
    falls back to a different system font, 0.84px wider). All 13 images load
    and stay lazy until scrolled to; the phone screens are served at their
    390px original for a 393px slot. No horizontal overflow at 320 to
    1440px; no console output (the export's redundant `allowfullscreen` is
    left out because `allow="fullscreen"` already covers it).
  - Unit 7, Outcome, Next project, Contact and Footer, polish (code done,
    waiting for review): `Outcome.tsx` (`#outcome`, light), `NextProject.tsx`
    (`#next-project`, a giant "PlateauMed" link to `/#selected-work`, hover
    turns it accent), and the shared home `Contact` section with the `Footer`.
    `Footer` and `Contact` got an optional `backToTopHref` so "Back to top"
    stays on this page (`#hero`); the home page still passes nothing and keeps
    `/#hero`. The Next-project summary and title now come from the PlateauMed
    entry in `data/projects.ts`, so they are defined once. `prefetch: false`
    is removed from the Lumière Couture link in `data/projects.ts`.
    Compared with the export at 1440px: Outcome and Contact and Footer match
    element for element. The Next-project title first wrapped onto two lines;
    see the PlateauMed update below.
  - PlateauMed title update (from the changed exports): `stitch/home.html` and
    `stitch/lumiere-case-study.html` now size the PlateauMed title with
    `clamp(88px,12.5vw,184px)` (home) and `clamp(88px,13.2vw,194px)` (case
    study), `-0.085em` tracking and no `break-words`. Home: `Project.fitTitle`
    (`types/project.ts`, set in `data/projects.ts`) makes `ProjectCard` apply
    that size from `md:` up. Case study: the same classes in `NextProject.tsx`,
    now centred. Below 768px the title still wraps. Measured in headless
    Chrome: one line at 768, 1024, 1280 and 1440px (180px home / 190px case
    study at 1440), no sideways scroll at 1440, 768, 767, 390 and 375px.
  - Context files updated (approved): `architecture.md`, `ui-context.md` and
    `project-overview.md` now cover the case-study route, `HeaderNav`,
    `data/case-studies/` and the `CaseStudy` type, the new `ui/` components,
    the `Statement` / `MonoLabel` `as` options, `backToTopHref` and the
    case-study layout rules.
  - Whole-page checks (Phase 2 final): tsc, lint and build pass; `/` and
    `/work/lumiere-couture` are static. Behaviour, in headless Chrome:
    "All projects" lands on Selected Work, Overview, Process and Design
    scroll to their sections, "Get in touch" goes to the home Contact,
    "Read case study" on the home page opens the case study, "Back to top"
    returns to the hero, hover and keyboard focus (2px accent ring) work on
    the Next-project link, no console output. Lighthouse, local production
    build: desktop 100 / 100 / 100 / 100 (Performance, Accessibility, Best
    Practices, SEO), mobile 100 / 100 / 100 / 100; initial transfer 598 KiB
    on desktop and 286 KiB on mobile because the screenshots load lazily.
    Metadata set: title, description and Open Graph image (`og.jpg`, 1200x630,
    opaque, 64 KB; the page also emits `twitter:card` `summary_large_image`).
  - `ProcessSteps` hardening (after review): one equal column per step from
    1280px with a 13.5rem minimum, so long lists scroll sideways in a
    labelled, keyboard-focusable region (thread and cards scroll together);
    thread nodes are now HTML dots inside each column, so they align with
    their cards for any count; an empty list renders nothing. The repo has no
    test runner (adding one needs a new dependency, so it was not added).
    Checked in headless Chrome on a temporary page (removed) with 0, 1, 5 and
    55 steps at 1440, 1280 and 375px: node-to-card centre offset 0.01px or
    less, thread ends on the first and last node, 5 steps fit without
    scrolling at 1280px, 55 steps scroll (216px cards), Tab reaches the
    region, focus ring shows, ArrowRight reaches the last card, mobile stays
    stacked with no page overflow, no console errors.
  - Images: all 13 matched to the export (see data file). `img2.png` and
    `img8.png` are the trio and duo showcases. The folder also held extra
    files earlier (`Basket`, `Cart11`, `ContactPage`, ...) that are not used.

- **Phase 2, Lumière Couture — mobile match**
  (`feature-specs/05-lumiere-couture-mobile.md`): complete. Confirmed by me
  that the page matches both designs. Step 1 (compare
  `stitch/lumiere-case-study-mobile.html` with the page and propose units) is
  done and approved. Plan approved: four units (1 Nav, Hero and Overview;
  2 Problem & Solution and Process; 3 Wireframes & UI; 4 Outcome, Next
  project, Contact and polish). Mobile changes are scoped with `max-md:` so
  768-1279px and desktop stay as they are. No new tokens needed: every size in
  the export already exists (`display-giant-mobile`, `display-section-mobile`,
  `wordmark-lg-mobile`, `statement-lg-mobile`, ...); the export's wordmark line
  height is 0.88 where the token uses 1, same as the home page.
  - Unit 1, Nav, Hero and Overview (done): mobile
    menu shows "Projects" (`shortLabel` on the case-study link, `MobileMenu`
    uses `shortLabel ?? label`; home links have none, so unchanged). Hero:
    straight vertical thread (second SVG, `md:hidden`; the curve is
    `max-md:hidden`), 16px side padding, summary hidden, Product Detail card
    hidden (`hideOnMobile`), shorter card text (`mobileBody`), 2x2 meta in
    `mono-sm`. Overview: one merged paragraph (`mobileParagraph`, the two
    desktop paragraphs are `max-md:hidden`), tighter gaps. New optional
    fields in `types/case-study.ts` and `data/case-studies/lumiere-couture.ts`.
    Checked in headless Chrome at 390px against the export (hero at 884px
    high): every box, font size, line height, tracking, colour and spacing
    matches; only the hero label's box is narrower (no visual effect). 768,
    1024 and 1440px: all Hero and Overview boxes identical to the previous
    code. No sideways scroll at 320, 375 or 390px. tsc, lint and build pass;
    `/` and `/work/lumiere-couture` are static. The export itself overflows
    sideways (473px wide at 390px); the page does not.
  - Unit 2, Problem & Solution and Process (done):
    Problem & Solution: 16px side padding, 32px gaps, no rule between the
    statement and the cards, tighter cards (`p-md`, `gap-xs`), shorter card
    text (`mobileBody`). Process: label above the heading, intro hidden,
    heading 56px, and `ProcessSteps` below 768px is one bordered box with a
    thread down its left side and no card per step (shorter step text through
    `mobileBody`; tablet and desktop cards unchanged). The thread nodes sit
    beside their own step (a rail inside each step, the line stretches to the
    next node), where the export's fixed-length thread drifts away from the
    steps and ends beside step 4. The heading's shrink divisor is `/6.3`
    ("EXPERIENCE." is 349px wide at 56px), so it is exactly 56px at 390px and
    shrinks only below 381px. At 390px every box, font size, line height,
    tracking, colour and spacing matches the export (heading 56px; step text
    within 0.2px); the section heights match (Problem & Solution 750px,
    Process 805.9 vs 806.1px). 768, 1024, 1279 and 1440px: all boxes identical
    to the previous code. No sideways scroll at 320, 375 or 390px. tsc, lint
    and build pass; both routes static.
  - Unit 3, Wireframes & UI (done): chips hidden;
    the wireframe flow is a plain list below 768px (`mobileTitle`,
    `mobileLabel`; sketch, text and summary hidden); screens have no browser
    bar or phone bezel look, just a padded box with a 384px scroll area;
    captions are one line (`caption.mobile`); showcases are 288px high; the
    prototype keeps a slim bar ("Prototype Walkthrough" / "Vimeo",
    `mobileBar`) and a full-width 9:16 player. Shared `BrowserFrame`,
    `PhoneFrame` and `FigureCaption` got optional `mobileBar` and
    `mobileTitle` props (nothing changes at 768px and above). Mobile order is
    showcases, desktop screens, phone screens, prototype, as in the export
    (CSS `order` below 768px, so the tab order is desktop screens, then phone
    screens, which is the same as the visual order since showcases are not
    focusable). `sizes` give phones the 640px images (all 13 load, lazy until
    scrolled to). At 390px the section height equals the export's
    (6990.9px) and every figure, frame, caption, list row and the prototype
    bar sits at the export's position with the same type; 768, 1024, 1279 and
    1440px: all boxes identical to the previous code. No sideways scroll at
    320, 375 or 390px; console clean at 390 and 1440px; tsc, lint and build
    pass, both routes static. `components/ui/README.md` is updated in Unit 4.
    The export's own screenshots are expired Google links, so only the boxes
    (not the pictures) were compared.
  - Unit 4, Outcome, Next project, Contact and polish (code done, waiting for
    review): Outcome is stacked with label / value rows (`mobileBody`,
    `mobileTerm`, values in `mono-sm`); Next project is label, title, then
    summary (the row uses `max-md:contents` and `order`); Contact needed no
    change (it is the home page's mobile Contact, and already matches the
    export: 599px, same boxes). The export's title "PLATEAUMED" first
    overflowed its column (456px wide at 72px); the export was then updated by
    me to `clamp(44px, 13.2vw, 54px)`, `-0.085em` tracking and centred text,
    and the page uses those values (51.48px at 390px, 44px at 320px, one line,
    no sideways scroll). Next project is now 254.2px high, same as the export.
    Fixed on the way: a 32px `gap` in a 12-column grid is 352px of column gaps,
    which overflowed at 320px; Outcome now sets only the row gap on phones.
    Whole page at 390px: every section height equals the export's (overview
    444, challenge 750, process 806.1, design 6990.9, outcome 537, next project
    254.2, contact 599) except the Hero (844 against the export's 884, Stitch's
    stand-in for full screen). 768, 1024, 1279 and 1440px: all boxes in
    Outcome, Next project and Contact identical to the previous code. Home
    page: its rendered HTML is identical to the commit before the mobile work
    (`main`, built and compared without scripts). No sideways scroll at 320,
    360, 375, 390, 414 and 767px. Every link under 44px high has a tap area
    (header MENU, footer links). Lighthouse mobile (local production build):
    Performance 100, Accessibility 100, Best Practices 100, SEO 100 (LCP 0.9s,
    CLS 0, TBT 20ms, 322 KiB). tsc, lint and build pass, both routes static.
    `components/ui/README.md` documents the new props and the phone-layout
    conventions. A "→" glyph is wider than the export's (IBM Plex Mono's
    subset has no arrow, so the system font draws it); the same applies to
    the desktop page.
- **Phase 2, Lumière Couture — tablet match**
  (`feature-specs/06-lumiere-couture-tablet.md`, branch
  `feat/lumiere-couture-tablet`): complete. Confirmed by me that the page
  matches all three designs (tablet, mobile and desktop). Step 1 report done and plan
  approved: four units (1 Header, Hero and Overview; 2 Problem & Solution and
  Process; 3 Wireframes & UI; 4 Outcome, Next project, Contact, polish and
  final checks). The export gives no width; its `min-h-[1024px]` hero and
  thread suggest 768px, and the page matches it at 768px and 1024px. The
  existing mapping (tablet = `md:`, desktop = `xl:`) fits; the export's `lg:`
  splits (1024px) sit inside the tablet range.
  - Unit 1, Header, Hero and Overview (code done, waiting for review): the
    case-study header pill is tighter from 768px to 1023px (`max-lg:` gaps and
    padding, no wrapping, "Get in touch" `shrink-0`), applied only on
    `/work/` paths so the home header is unchanged. Hero highlight cards are
    3 across and the meta row 4 across from `md:` (was `xl:`). Overview's two
    paragraphs sit side by side from `md:`. Measured in headless Chrome
    against the tablet export at 768px and 1024px: title (88px, two lines at
    768px), the three cards, the four meta items, the section heights and the
    Overview paragraphs have identical boxes. The only difference is the
    nav pill, 9px wider than the export's because the "←" glyph falls back to
    a system font (same as before). No sideways scroll at 375, 768, 834,
    1024, 1279, 1280 and 1440px. 1280px, 1440px and 375px layouts are as before
    (3 cards, 4 meta items, two paragraphs at desktop; 2x2 meta and hidden
    Product Detail card on mobile). tsc, lint and build pass; `/` and
    `/work/lumiere-couture` are static.
  - Unit 2, Problem & Solution and Process (code done, waiting for review):
    the two cards sit side by side from `md:`. `ProcessSteps` has a tablet
    layout: 768-1023px is two columns of cards under a decorative thread whose
    five nodes are spaced evenly (HTML dots, so they stay round; the export
    stretches them into ovals); from 1024px (`lg:`) it is five equal columns
    with a node over each card, as in the export, where it used to start at
    1280px. The sideways-scroll guard is 10rem per step from 1024px and stays
    13.5rem from 1280px. Phones and 1280px+ are unchanged. Measured in headless
    Chrome against the tablet export at 768px and 1024px: section heights,
    heading (80px / 68px), the five cards and both Problem & Solution cards have
    identical boxes and type. Differences: the thread's nodes are round and (at
    1024px) sit over the card centres and the thread runs between the first and
    last node, where the export stretches both across the full width. 1440px
    cards and nodes match the earlier measurements (centres 166 to 1268px); 375px
    unchanged (750px and 801px section heights); no sideways scroll at 375, 768,
    834, 1024, 1279, 1280 and 1440px; no scrolling in the steps region. tsc,
    lint and build pass; both routes static. `components/ui/README.md` for
    `ProcessSteps` is updated in the final unit.
  - Unit 3, Wireframes & UI (code done, waiting for review): from `md:` the
    wireframe flow is two columns (five from `lg:`), desktop screens and
    showcases two columns, the first phone row three columns (middle phone
    lowered, `md:mt-lg`) and the second two columns. `BrowserFrame` truncates a
    long URL and keeps its label and window dots from shrinking, and the 540px
    frames are 360px from 768px to 1279px (`md:max-xl:h-[360px]`, desktop stays
    540px). `sizes` on the screenshots now give tablets 50vw (desktop screens,
    showcases, second phone row) or a third of the width (first phone row)
    instead of full-width files. Measured in headless Chrome against the tablet
    export at 768px and 1024px: the section height (6062px at 768px), heading,
    chips, wireframe cards, all 14 figures, all 11 scroll areas, bars and the
    prototype player have identical boxes, and the URL truncates in the same
    two bars. At 375px, 1280px and 1440px every measured box is identical to the
    code before this unit (built and compared). No sideways scroll at 375, 768,
    834, 1024, 1279, 1280 and 1440px. tsc, lint and build pass; both routes
    static. `components/ui/README.md` is updated in the final unit.
  - Unit 4, Outcome, Next project, Contact, polish and final checks (code
    done, waiting for review): Outcome's three facts sit in a row from `md:`;
    the PlateauMed title is `clamp(76px,12.5vw,104px)` from `md:` to `xl:` (96px
    at 768px, 104px from about 832px) and keeps its desktop clamp from `xl:`.
    Contact needed no change (already the home page's tablet layout). Measured
    against the tablet export at 768px and 1024px: every section position, font
    size, line height and tracking matches; the only differences are text box
    widths and one-pixel heights from the export's block `dt` / inline text
    elements and fonts. Whole-page boxes compared with the code before the
    tablet work: the case study at 375, 390, 1280 and 1440px and the home page
    at 375, 768, 1280 and 1440px are identical (every header, section and
    element box). No sideways scroll at 375, 768, 834, 1024, 1279, 1280 and
    1440px; no console errors or warnings at 375, 768 and 1024px; 1024x768
    landscape loads without overflow. Header, in-page (Overview, Process,
    Design, Contact) and "All projects" links point at existing targets. Every
    link and button is at least 44px tall at 768, 1024 and 1279px except the
    shared vertical "Available for work" tab (34px wide; shown from 1024px,
    unchanged by this work). No hardcoded hex values, `any`, `@ts-ignore`,
    placeholder comments or external image URLs. tsc, lint and build pass; both
    routes static. Lighthouse (local production build): mobile and desktop both
    100 / 100 / 100 / 100 (LCP 0.9s mobile, 0.2s desktop; CLS 0; TBT 10ms and
    0ms). `components/ui/README.md` documents the tablet layouts. Context
    files: no new tokens are needed. Applied (approved by me): `ui-context.md` now says five-column
    splits start at `lg:`, and the "Case-study tablet" open question is closed.
- Phase 2 is done. Phase 3 (Launch) is in progress.

## In Progress

- **3D artwork from the exports** (code done, waiting for review): from
  `public/images/art/`, `image_1` on the hero, `image_2` to `image_4` around
  the wordmark, the stethoscope and shopping-bag files and `image_5`
  to `image_9` over the project titles. Kind Words keeps `image_10`, `image_11`
  and stays hidden.
- **Export refresh** (code done, waiting for review): light-panel snapshot cards are
  solid with a shadow, and the third card of Hiring Insights, Zodo Terminal and
  Headborn Studios is dark; card hairlines 12%; six new taglines; Zodo Terminal
  cards 2 and 3 swapped. Its link stays "Visit live site", decided by me,
  though the exports say "View on GitHub". Portrait and hidden Reviews unchanged.
- **Snapshot cards and Kind Words from the new home exports** (code done, waiting
  for review): each project shows three product-snapshot
  cards on every width (`SnapshotCard`, `Project.snapshots`), replacing the
  mockup cards; the line-art icon has its own row from 768px; the PlateauMed
  title uses `clamp(44px,13.2vw,54px)` on phones. New `Reviews` section
  (`#reviews`, between Selected Work and About), copy in `data/site.ts`. Built
  but not rendered, decided by me, until real testimonials exist: to show it,
  add `<Reviews />` after `<SelectedWork />` in `app/page.tsx`.
  Compared in headless Chrome with the three exports at 390, 768, 1024 and
  1440px: project panel heights, card boxes and type, and the Reviews height
  match. No sideways scroll at 320 to 1440px, no console output. tsc, lint and
  build pass; both routes static. Lighthouse not re-run. Not applied: the
  exports' new About portrait and testimonial preview links do not load, so
  the portrait is unchanged and the previews are empty panels. Known older
  difference: the PlateauMed title is larger than the tablet export's 88px
  (96px at 768px, 128px at 1024px).

- **Content update from the new Lumière Couture Stitch exports** (desktop,
  tablet and mobile replaced; code done, not committed): wireframe step 02
  reads "02 Series, Catalog Storefront, Classic & Lumière Lab." on desktop and
  tablet and "02 · 02 Series, Catalog & LAB" in the phone list (both in
  `data/case-studies/lumiere-couture.ts`); on tablet, step 05 fills the
  bottom row of the two-column grid (`md:max-lg:odd:last:col-span-2` in
  `WireframesUI.tsx`, so it only applies from 768px to 1023px and only when
  the last step would sit alone); the Headborn Studios live-site link is
  `https://hbstudios.vercel.app/` (`data/projects.ts`). The new exports agree
  with all four instructions. Wireframe section boxes match the tablet export
  at 768, 834 and 1024px and the desktop export at 1440px; 375px and 1279px
  have no sideways scroll and are otherwise unchanged. tsc, lint and build
  pass; both routes static. "Batch 1.2" no longer appears anywhere; the old
  Headborn URL remains only in the read-only `stitch/home*.html` exports.

- **About portrait update from the new home exports** (code done, not
  committed): the About portrait is `public/images/portrait.png` (the new image, 1122x1402,
  664 KB, saved over the old file; `data/site.ts`), and all three new exports show it at its natural ratio with
  no crop (`w-full h-auto block`). `About.tsx` now uses `block h-auto w-full`
  at every width; the cropped versions (288px on mobile, 320px on desktop) are
  gone, which also closes the "Portrait crop" question. The exports' own image
  links still do not load (a 24px empty image), so only widths and positions
  were compared: the image box is 341, 686, 297 and 435px wide at 375, 768,
  1024 and 1440px, at the exports' positions, with the info list below it.
  Heights follow the 1122x1402 ratio (426, 858, 371 and 544px). No sideways
  scroll at 375, 768, 1024, 1279 and 1440px. tsc, lint and build pass; both
  routes static. The new mobile export also changes the PlateauMed title to
  `clamp(44px,13.2vw,54px)` with 0.84 line height; that is in Selected Work,
  not About, so it is not applied yet.

- **Phase 3, Launch** (branch `feat/launch`, started): done so far, the reply
  time ("48 hours") and the LinkedIn link
  (`https://www.linkedin.com/in/kenneth-anazodo`). Still open, to be supplied
  later: the real GitHub, Instagram and X / Twitter URLs (`socialLinks` in
  `data/site.ts` keeps the design's generic ones), the CV file (`cvLink` is `/#about`),
  the favicon (`app/favicon.ico` is the Next.js default) and the domain (for
  `metadataBase`). Then: final Lighthouse and accessibility pass, deploy to
  Vercel, point the domain.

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
14. **Mobile wireframe match (done):** built in four units against
    `stitch/home-mobile.html`. Mobile issues that the export also had, now
    fixed:
    - How I Work, 375px: "INTERFACE" overflows its column and hides its dot.
      Suggested fix: smaller column gaps on mobile and a non-shrinking dot.
    - Header, 375px: "Get in touch" wraps onto two lines.
    - Contact, 375px: the knot thread crosses the statement text.
15. **Tablet match (done):** built in two units against
    `stitch/home-tablet.html` (see Completed).

### Phase 2: Lumière Couture case study (`/work/lumiere-couture`) (done)

1. Export the case study from Stitch to `stitch/lumiere-case-study.html`.
2. Case-study nav variant and hero (title, summary, three highlight cards).
3. Overview, and Problem & Solution.
4. Process (five steps on the thread).
5. Wireframes & UI: wireframe flow, desktop and mobile screen showcases.
6. Closing section (to be confirmed, see Open Questions) and page polish.
7. **Mobile match (done):** `feature-specs/05-lumiere-couture-mobile.md`
   (390px design, four units; see Completed).
8. **Tablet match (done):** `feature-specs/06-lumiere-couture-tablet.md`
   (four units; see Completed).

### Phase 3: Launch

1. Fill in all placeholders (see Open Questions).
2. Final Lighthouse and accessibility pass.
3. Deploy to Vercel and point the domain.

## Open Questions

- **Testimonials:** real quotes, names, roles, companies and preview images
  are needed (`reviews` in `data/site.ts`). The quotes, names and five-star
  ratings are placeholders; replace them before rendering the section.
- **Hiring Insights card:** "[X] · [X]" is a placeholder in the design.
- **About portrait (resolved):** keep the current `portrait.png`.
- **Placeholders on the page:** the GitHub, Instagram and X / Twitter links
  (still the design's generic URLs), the "Download CV" link and the favicon
  (still the Next.js default) are placeholders. The reply time ("48 hours")
  and the LinkedIn link are set.
- **Favicon:** which icon should replace the Next.js default?
- **Site URL:** once the domain is set, add `metadataBase` in
  `app/layout.tsx`. Local builds warn about it and use `localhost` for the
  Open Graph image address.
- **Reply time (resolved):** 48 hours.
- **Social links:** LinkedIn is set. Real URLs for GitHub, Instagram and X /
  Twitter are still needed (they keep the design's generic ones).
- **CV:** the CV file to add to `public/`; "Download CV" currently links to
  `#about`.
- **Portrait (resolved):** the About portrait is saved at
  `public/images/portrait.png`. Use it in place of the export's expiring
  Google URL.
- **Portrait crop (resolved):** the About portrait is shown whole at its
  natural ratio at every width, as in the new home exports.
- **Hero thread animation:** the export mentions a "scroll-linked hero
  thread" but doesn't implement it. Build it later, or keep it static?
- **Case study ending (resolved):** the export ends with Outcome, Next
  project (PlateauMed) and the shared Contact and Footer.
- **Case study route (resolved):** `/work/lumiere-couture`.
- **Next project link:** "PlateauMed" goes to `/#selected-work` for now, as
  exported. Its text duplicates `data/projects.ts`; derive it from there in
  Unit 7.
- **Case-study tablet (resolved):** built against
  `stitch/lumiere-case-study-tablet.html` (see In Progress).
- **Next project title on phones (resolved):** the export was updated to a
  `clamp(44px, 13.2vw, 54px)` centred title; the page follows it.
- **Image weight (checked):** `ConceptPage.jpg` (5.9 MB) and `HomePage.jpg` (3
  MB) are large, but they load lazily and `next/image` resizes them;
  Lighthouse is 100 across the board. Compressing the originals would still
  help anyone scrolling through every frame.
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
