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
| `Statement` | `theme`, `lines: [first, second]` | The second line is quieter. |
| `MonoLabel` | `size?: "sm" \| "md"`, `as?` | Inherits its colour. |
| `StatusDot` | native `span` props | Decorative accent dot. |
| `ProjectCard` | `Project` fields plus `icon`, `iconPlacement`, `thread` | Full-screen project panel. |
