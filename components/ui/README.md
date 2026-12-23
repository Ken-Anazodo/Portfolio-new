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
| `ProjectCard` | `Project` fields plus `icon`, `iconPlacement`, `thread` | Full-screen project panel. |
| `FigureCaption` | `title`, `detail`, `theme?` | Mono caption for a `<figure>`: title left, quieter detail right. |
| `BrowserFrame` | `url`, `caption`, `barLabel?`, `windowDots?`, `viewportHeight?: 540 \| 600 \| 640`, `children` | Dark browser window around a screenshot. With `viewportHeight` the content scrolls (keyboard-focusable region); without it `children` render as they are. Renders the `<figure>` and caption. |
| `PhoneFrame` | `caption`, `children` | Dark bezel with a 520px scrolling screen for a mobile screenshot. Renders the `<figure>` and caption; position it with `className`. |
| `ProcessSteps` | `theme`, `steps: { label, body }[]`, `aria-label?` | Step cards as an `<ol>`; renders nothing for an empty list. Stacked below 1280px. From 1280px: one equal column per step (at least 13.5rem each), a thread node above each card, and a keyboard-focusable sideways scroll area (labelled `aria-label`, default "Process steps") when the list is too wide. |
