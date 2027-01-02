# UI Context

## Theme

Editorial and high-contrast, with dark and light sections that alternate
down the page. There is no theme toggle: each section has a fixed theme. Dark
sections use a near-black background with bone (off-white) text; light
sections use bone with near-black text; the Contact section is a full-bleed
burnt orange. A single vivid orange-red accent marks anything that matters:
the "living thread" (a thin SVG line that runs through every section and links
them), status dots, section labels and highlights. The type is huge and
tightly tracked (giant uppercase display headlines and wordmarks), paired with
small uppercase mono labels. Floating UI (nav, tabs, sticky labels) uses glass
pills: a translucent dark fill, backdrop blur and a hairline border.

## Colors

Tokens are defined once in `app/globals.css` under `@theme`, which makes them
available both as Tailwind classes (`bg-dark-surface`, `text-bone`,
`border-bone/15`) and as CSS variables (`var(--color-dark-surface)`). All
components must use these tokens, never hardcoded hex values.

### Core palette

| Role                    | CSS Variable              | Value     |
| ----------------------- | ------------------------- | --------- |
| Accent (thread, dots, labels) | `--color-accent`    | `#FF3B12` |
| Accent deep (buttons, Contact bg) | `--color-accent-deep` | `#C85000` |
| Bone (light bg / text on dark) | `--color-bone`     | `#F1EEE6` |
| Ink (text on light)     | `--color-ink`             | `#11100F` |
| Void (deepest black)    | `--color-void`            | `#070605` |
| Muted text on dark      | `--color-muted-dark`      | `#AAA79F` |
| Muted text on light     | `--color-muted-light`     | `#66625B` |
| Text on accent          | `--color-light-on-primary`| `#FEFEFD` |

### By section theme

| Role            | Dark section                          | Light section                            |
| --------------- | ------------------------------------- | ---------------------------------------- |
| Page background | `--color-dark-surface` `#070605`      | `--color-light-surface` `#F1EEE6`        |
| Surface (cards) | `--color-dark-surface-container` `#11100F` | `--color-light-surface-container` `#E6E2D8` (or the page bg with a border) |
| Primary text    | `--color-bone` `#F1EEE6`              | `--color-ink` `#11100F`                  |
| Secondary text  | `text-bone/60`                        | `text-ink/60`                            |
| Muted text      | `--color-muted-dark` `#AAA79F`        | `--color-muted-light` `#66625B`          |
| Border          | `border-bone/15`                      | `border-ink/15`                          |
| Accent          | `--color-accent` `#FF3B12`            | `--color-accent` `#FF3B12`               |

The **Contact section** uses `bg-accent-deep` with `text-light-on-primary`,
`text-ink` for the second line of its statement, and `border-bone/25`.

The theme-to-class mapping lives in `lib/theme.ts`; components take a
`theme: "dark" | "light"` prop instead of repeating these classes.

### States

The design has no forms, so it defines no error or success colours. If a form
is added later, add these tokens rather than reusing the accent (which already
means "highlight"):

| Role    | CSS Variable           | Value                 |
| ------- | ---------------------- | --------------------- |
| Error   | `--color-state-error`  | To be defined         |
| Success | `--color-state-success`| To be defined         |

Text selection: `selection:bg-accent selection:text-bone`.

## Typography

| Role                              | Font          | Weights  | Variable / class                        |
| --------------------------------- | ------------- | -------- | --------------------------------------- |
| Display headlines (uppercase)     | Archivo       | 800      | `--font-display` / `font-display`       |
| UI text, headlines, wordmarks     | Inter Tight   | 500, 700 | `--font-sans` / `font-body`, `font-headline`, `font-statement`, `font-title`, `font-wordmark` |
| Labels, nav, buttons, chips (mono)| IBM Plex Mono | 400, 500 | `--font-mono` / `font-mono`             |

Fonts load through `next/font/google`. Mono text is always uppercase.

### Type scale

Three ranges: mobile (below 768px, no prefix), tablet (768–1279px, `md:`) and
desktop (1280px and up, `xl:`). Large display sizes have a `-mobile` variant
used by default, a `-tablet` variant at `md:`, and the desktop token at `xl:`
(e.g. `text-display-giant-mobile md:text-display-giant-tablet
xl:text-display-giant`). Sizes that are the same on tablet and desktop stay at
`md:`. Section layout splits stay at `md:` and `lg:`, as in the tablet export.

| Token             | Desktop (size / line / tracking / weight) | Mobile         | Used for                       |
| ----------------- | ----------------------------------------- | -------------- | ------------------------------ |
| `display-giant`   | 220 / 180 / -0.085em / 800                | 32 / 30        | Project titles                 |
| `display-giant-tablet` | 88 / 75.68 (0.86) / -0.07em / 800    | —              | Project titles, 768–1279px     |
| `display-hero`    | 132 / 108 / -0.085em / 800                | 32 / 30        | Hero headline                  |
| `display-section` | 80 / 68 / -0.085em / 800                  | 32 / 30        | Section headlines              |
| `wordmark-lg`     | 280 / 240 / -0.04em / 700                 | 32 / 32        | "Anazodo", "Let's talk"        |
| `wordmark-lg-tablet` | 132 / 116.16 (0.88) / -0.04em / 700    | —              | Same wordmarks, 768–1279px     |
| `headline-about`  | 160 / 144 / -0.04em / 700                 | 32 / 32        | "About / Ken"                  |
| `statement-lg`    | 50 / 52 / -0.025em / 500                  | 28 / 32        | Two-line statements            |
| `headline-md`     | 32 / 36 / -0.03em / 700                   | —              | Monogram, small headlines      |
| `title-card`      | 24 / 28 / -0.02em / 700                   | —              | Card titles                    |
| `body-md`         | 16 / 23 / 0 / 500                         | —              | Body copy                      |
| `mono-md`         | 14 / 18 / 0.07em / 500                    | —              | Labels, buttons, list items    |
| `mono-sm`         | 12 / 16 / 0.07em / 400                    | —              | Nav, chips, captions           |

Use `text-balance` on headlines and `text-pretty` on paragraphs.

## Spacing

| Token     | Value | Used for                           |
| --------- | ----- | ---------------------------------- |
| `xs`      | 4px   | Tight gaps, pill vertical padding  |
| `sm`      | 8px   | Small gaps                         |
| `md`      | 16px  | Card padding, default gaps         |
| `gutter`  | 24px  | Grid gutter                        |
| `lg`      | 32px  | Panel padding, larger gaps         |
| `margin`  | 40px  | Page side padding (`px-margin`)    |
| `xl`      | 64px  | Block separation                   |
| `section` | 120px | Section vertical padding (`py-section`) |

## Border Radius

| Context                                         | Class          | Value  |
| ----------------------------------------------- | -------------- | ------ |
| Pills: nav, buttons, chips, badges, status dots | `rounded-full` | 9999px |
| Small UI (bar-chart bars, small elements)       | `rounded-sm`   | 8px    |
| Cards / panels                                  | `rounded-md`   | 16px   |
| Feature tiles / modals / overlays   | `rounded-lg`   | 20px   |

`rounded` (12px) is available but not used in the current design.

## Component Library

No third-party component library (no shadcn/ui). Components are custom, built
with Tailwind CSS v4, TypeScript and a `cn()` helper (`clsx` +
`tailwind-merge`) in `lib/utils.ts`. Reusable building blocks live in
`components/ui/`, site-wide pieces in `components/layout/`, and page-specific
sections in `components/sections/<page>/`. Reuse an existing component before
creating a new one; when a new pattern appears, add it to `components/ui/` and
document it in `components/ui/README.md`.

| Component        | Purpose                                                        |
| ---------------- | -------------------------------------------------------------- |
| `Section`        | Full-bleed wrapper; `theme: "dark" \| "light" \| "accent"` sets bg, text, `px-margin` and padding |
| `SmartLink`      | Picks `next/link`, a new-tab `<a>` or a plain `<a>` from the `href` |
| `Button`         | Variants: primary (accent-deep pill), bone pill, glass pill with ↗ |
| `EditorialLink`  | Underline-wipe link with optional nudging arrow               |
| `Card`           | Elevated (surface fill) or outline (border only), themed       |
| `Badge`          | Small status pill inside cards (accent tint, outline or solid) |
| `Chip`           | Tech-stack pill                                                |
| `DisplayHeading` | `size: "giant" \| "hero" \| "section"`, takes an array of lines |
| `Statement`      | Two-line statement; the second line is muted (`/60`); `as: "p" \| "h2"` |
| `MonoLabel`      | Small uppercase mono label (e.g. "01 / HEALTH IT"); `as` can also be `h2`–`h4`, `dt` or `dd` |
| `StatusDot`      | Small decorative accent dot                                    |
| `ProjectCard`    | Full-screen project panel, themed; `fitTitle` scales a long title to the viewport |
| `SnapshotCard`   | Small tilted "product snapshot" card: label, short body (text or a decorative sketch) and status pill. Hairline at 12%, not the usual 15%. On light panels it is solid `light-surface-raised` `#FBFAF7` with `shadow-snapshot`; `tone: "dark"` keeps one card dark there |
| `BrowserFrame`   | Browser window for a screenshot: URL bar, optional window dots, optional scrolling viewport (a focusable region) |
| `PhoneFrame`     | Phone frame with a scrolling screen for a mobile screenshot    |
| `ProcessSteps`   | Step cards on the thread: one column per step at `xl`, scrolls sideways for long lists, stacked below `xl` |
| `FigureCaption`  | Mono caption for a frame or showcase image                     |

## Layout Patterns

### Case study pages

- The Stitch case-study export puts its desktop layout at `md:`. In code the
  desktop switch is `xl:` (≥1280px), `md:` (768–1279px) is the tablet layout,
  and `lg:` (1024px) is used for 12-column 4/8 splits and for five-column splits (wireframe flow, process steps), which are two columns from `md:` to `lg:`.
- A display heading that is wider than its column on small screens shrinks
  below 768px (a section-scoped `max-md:[font-size:min(...)]`), so a long word
  never forces sideways page scroll.
- A very long single word (PlateauMed) sets `fitTitle` / its own `clamp()` size
  with `-0.085em` tracking from `md:` up, so it stays on one line.
- Screenshots use `next/image` with real dimensions and `sizes`, lazy-loaded.
- Phone layouts (below 768px) are built with `max-md:` classes on the same
  components, so tablet and desktop stay as they are. Phone-only text and
  dropped elements come from optional `mobile…` / `hideOnMobile` fields in the
  data file. The conventions and examples are in `components/ui/README.md`
  ("Phone layouts").

- **Navbar:** fixed at the top, transparent bar (`pointer-events-none`)
  holding two glass pills: the KA monogram on the left; section links plus a
  "Get in touch" button on the right. Links are hidden below `md`. Case-study
  pages swap the links for "← All projects · Overview · Process · Design".
- **Glass pill:** `bg-dark-surface-container/60 backdrop-blur-md border
  border-bone/15 rounded-full`. Used for the nav, availability tab, sticky
  labels and secondary buttons.
- **Availability tab:** fixed to the right edge and vertically centred,
  vertical text (`[writing-mode:vertical-rl] rotate-180`) with a pulsing
  accent dot; shown at `lg` and up.
- **Sections:** full-bleed, `px-margin py-section`, alternating dark and light,
  separated by `border-t border-bone/15` (or `ink/15`). Key sections are at
  least one screen tall (`min-h-screen`).
- **Grid:** 12 columns, `gap-gutter`. Common splits: 9/3 (hero),
  6/6 (How I Work, About header), 5/7, 4/4/4 (cards and bios), 8/4
  (testimonial and preview). Everything stacks to `col-span-12` on
  mobile.
- **Project panels:** one `min-h-screen` panel per project, with a header row
  (category label + tagline), a centred giant title, three overlapping
  snapshot cards (stacked below 768px, in a tilted row from 1024px), a 3D
  tile over the title, and a footer row (tech chips + outbound link) above
  a top border. A sticky "Selected work" glass label sits above the panels.
- **Statements:** two lines, the first full strength and the second muted.
- **Info lists:** `<dl>` rows in a 1/2 grid of mono labels and values,
  divided by hairline borders.
- **Living thread:** decorative `aria-hidden` SVG paths in `stroke-accent`
  (1.5px), absolutely positioned behind content, with filled or outlined node
  circles (r 5–7) at key points.
- **Footer:** sits inside the Contact section, above a top border: social
  links, copyright and "Back to top".
- **Modals:** none in the current design. If one is needed, use a centred
  panel with `rounded-lg`, the dark surface, a hairline border and a
  backdrop-blur overlay, to match the glass pills.

## Motion

| Token              | Duration | Easing                          | Used for                          |
| ------------------ | -------- | ------------------------------- | --------------------------------- |
| `editorial-reveal` | 850ms    | `cubic-bezier(0.16, 1, 0.3, 1)` | Headline blur-in, button scale    |
| `link-wipe`        | 400ms    | `cubic-bezier(0.16, 1, 0.3, 1)` | Link underline, arrow nudge, hover colours |
| `node-pop`         | 500ms    | `cubic-bezier(0.16, 1, 0.3, 1)` | Thread nodes                      |

Interactions: links get an underline that wipes in from the left and an arrow
that nudges 3px up and right; buttons scale to 1.02 on hover; the hero tile
tilts with the cursor (±14°). All motion is disabled under
`prefers-reduced-motion: reduce`.

## Icons

No icon library. The design uses:

- **Unicode arrows** for direction and actions: ↗ (external / contact), ↓
  (scroll), ↑ (back to top), ← (back). They inherit the text colour and size,
  and are marked `aria-hidden="true"`.
- **3D artwork** (`public/images/art/`): unframed PNGs, `object-contain`, on
  the hero and around the wordmark; decorative ones have empty `alt`. Each
  project title has one.

- **Status dots:** `h-2 w-2 rounded-full bg-accent` (with `animate-pulse` for
  "available").

If a UI icon set is ever needed, use Lucide React with `strokeWidth={1.5}` to
use `h-4 w-4` inline, `h-5 w-5` in buttons.