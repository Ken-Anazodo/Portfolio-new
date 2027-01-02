# UI building blocks

Generic components with no page copy. Everything comes in through props, and
every component accepts `className`, which is merged with `cn()`.

| Component | Props | Notes |
| --- | --- | --- |
| `Section` | `theme: "dark" \| "light" \| "accent"` | Background, text colour, `px-margin py-section`. |
| `SmartLink` | `href` | `/…` uses `next/link`; `http…` opens in a new tab; `#…` and `mailto:` stay plain. Used by `Button` and `EditorialLink`. |
| `Button` | `href`, `variant?: "primary" \| "bone" \| "glass"` | A link styled as a pill. `bone` and `glass` add a nudging ↗. |
| `EditorialLink` | `href`, `size?: "sm" \| "md"`, `arrow?: "external" \| "down" \| "up" \| "none"`, `underline?: Theme` | Underline wipe on hover. |
| `Card` | `theme`, `variant?: "elevated" \| "outline"`, `as?` | Defaults to `p-md gap-sm`; override for larger cards. |
| `Badge` | `variant`, `theme?` | `accent-tint`, `ink-tint`, `outline`, `solid` are pills; `accent-text`, `ink-text`, `muted-text` are bare. |
| `Chip` | `theme` | Tech-stack pill. |
| `DisplayHeading` | `size: "giant" \| "hero" \| "section"`, `lines`, `as?` | A line is a string or `{ text, className }`. |
| `Statement` | `theme`, `lines: [first, second]`, `as?: "p" \| "h2"` | The second line is quieter. |
| `MonoLabel` | `size?: "sm" \| "md"`, `as?: "p" \| "span" \| "h2" \| "h3" \| "h4" \| "dt" \| "dd"` | Inherits its colour. |
| `StatusDot` | native `span` props | Decorative accent dot. |
| `ProjectCard` | `Project` fields plus `art`, `cards`, `thread` | Full-screen project panel. `art` floats a decorative image over the title. `cards` sets each snapshot card's width and tilt from 768px. |
| `SnapshotCard` | `theme`, `title`, `gap`, `blocks`, `status` | Product-snapshot card. `blocks` are lines of text or decorative sketches (`types/project.ts`); a `quiet` status has no dot. |
| `FigureCaption` | `title`, `detail`, `mobileTitle?`, `theme?` | Mono caption for a `<figure>`: title left, quieter detail right. With `mobileTitle`, phones (below 768px) show that one line instead. |
| `BrowserFrame` | `url`, `caption`, `barLabel?`, `windowDots?`, `viewportHeight?: 540 \| 600 \| 640`, `mobileBar?: { url, label }`, `children` | Dark browser window around a screenshot. A long URL truncates and the label keeps its width. With `viewportHeight` the content scrolls (keyboard-focusable region; the 540px height is 360px from 768px to 1279px); without it `children` render as they are. Renders the `<figure>` and caption. Below 768px the bar is hidden (pass `mobileBar` to keep a slim one with its own text), the window dots are hidden and a scroll area is 384px high in a `p-sm` box. |
| `PhoneFrame` | `caption`, `children` | Dark bezel with a 520px scrolling screen (384px below 768px) for a mobile screenshot. Renders the `<figure>` and caption; position it with `className`. |
| `ProcessSteps` | `theme`, `steps: { label, body, mobileBody? }[]`, `aria-label?` | Step cards as an `<ol>`; renders nothing for an empty list. From 768px to 1023px: two columns under a decorative thread with evenly spaced round nodes. From 1024px: one equal column per step (at least 10rem each, 13.5rem from 1280px), a thread node above each card, and a keyboard-focusable sideways scroll area (labelled `aria-label`, default "Process steps") when the list is too wide. Below 768px the steps are one bordered box with a thread down its left side (a node beside each step) and no card per step. |

## Phone layouts (below 768px)

The case study has a separate phone design (`stitch/lumiere-case-study-mobile.html`). It is built with `max-md:` classes on the same components, so 768px and up are untouched.

- **Shorter text** comes from optional `mobile…` fields in the data file (`mobileBody`, `mobileLabel`, `mobileTitle`, `mobileTerm`, `mobileParagraph`, `caption.mobile`). A component renders both texts and hides one per breakpoint (`md:hidden` / `max-md:hidden`).
- **Dropped elements** use `hideOnMobile` in the data, or `max-md:hidden` in the section.
- **Reordering** uses `max-md:order-*` on the section's children (Wireframes & UI puts the showcases first on phones).
- **Gaps in a 12-column grid:** on phones set `max-md:gap-x-0` plus a row gap. Eleven 32px column gaps are wider than a 320px screen.
- **Fitting a long word** (a giant title) uses `max-md:[font-size:min(var(--text-display-…-mobile),calc((100vw-2rem)/N))]`, where N is the word's width in em.

## Tablet layouts (768px to 1279px)

The case study has a tablet design (`stitch/lumiere-case-study-tablet.html`), built with `md:` / `lg:` classes on the same components. Phones (`max-md:`) and desktop (`xl:`, 1280px and up) are unchanged.

- **Where layouts switch:** two-column and three-column splits start at `md:` (768px); five-column splits (wireframe flow, process steps) start at `lg:` (1024px) and are two columns before that. The 4/8 and 6/6 header splits stay at `lg:`.
- **Tablet-only sizes** are `md:max-xl:` classes (the 360px frames) or tablet tokens such as `display-giant-tablet`; the Next-project title uses `clamp(76px,12.5vw,104px)` from `md:` and its own larger clamp from `xl:`.
- **Header:** on `/work/` pages the pill is tighter below 1024px (`max-lg:` gaps and padding), because the case-study nav has four links. The home header is not changed.
- **`sizes`** on screenshots give tablets their column width (`calc(50vw - …)` for two columns, a third for three).
- **Touch:** nothing depends on hover; the scroll areas are focusable regions and the thread is decorative.
