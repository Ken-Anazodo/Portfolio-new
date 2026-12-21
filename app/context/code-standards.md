# Code Standards

These standards apply to the portfolio site of Kenneth Anazodo ("The Clan
Chief"): a Next.js + TypeScript + Tailwind CSS v4 site built from Google Stitch
designs. Read them together with `overview.md` (what we're building) and
`UI Context.md` (how it looks).

## General

- Match the Stitch design exactly. Don't redesign, restyle or "improve" visuals
  while converting; propose design changes separately.
- Keep components small and single-purpose. A section component composes UI
  components; it doesn't reimplement them.
- Reuse before you create. Check `components/ui/` and `components/layout/`
  first. If a new pattern appears in two or more places, extract it into
  `components/ui/` and document it in `components/ui/README.md`.
- Keep content out of components. Copy, links and lists live in `data/` and
  come in through props, so text changes never require touching markup.
- Fix root causes; don't layer workarounds (no `!important`, magic offsets or
  `@ts-ignore` to silence a problem).
- Don't mix unrelated concerns in one file: layout, content and interactive
  behaviour each have their own place.
- Leave no placeholders behind in finished work: no "rest of section here"
  comments, no `TODO` without a clear owner and reason. Content placeholders
  from the design (e.g. "reply within [X] hours") stay exactly as written
  until real content replaces them, and are tracked in `overview.md`.
- Every change must pass `npx tsc --noEmit`, `npm run lint` and
  `npm run build` with zero errors and zero warnings before it's considered
  done.

## TypeScript

- Strict mode is required (`"strict": true` in `tsconfig.json`). Every source
  file is `.ts` or `.tsx`.
- No `any`, no `@ts-ignore`, no `@ts-expect-error` without an explanation, and
  no `as` casts to force a type that isn't already true. Use `unknown` and
  narrow it.
- Every component has an explicit props type, named `<Component>Props`, defined
  next to the component. Extend native element props where a component wraps
  an element (e.g. `ComponentPropsWithoutRef<"a">`).
- Model variants as string-literal unions (`theme: "dark" | "light"`,
  `size: "giant" | "hero" | "section"`), not booleans or free strings.
- Data files export their types (`Project`, `ProjectCard`, `SocialLink`) and
  type their arrays with them; use `as const satisfies` where literal types
  help.
- Shared types used across features live in `types/`; types used by one
  module stay in that module.
- Prefer `type` for props and data shapes; use `interface` only when
  declaration merging is needed.
- Use the `@/` import alias; no deep relative imports like `../../../`.
- If external input is ever added (form submissions, query params, API
  responses), validate it at the boundary with a schema (e.g. Zod) before
  using it.

## Next.js

- Use the App Router. One route = one folder in `app/` with a `page.tsx`.
- Default to Server Components. Add `"use client"` only when a component needs
  browser APIs, state or event handlers (e.g. the cursor-tilt `HeroTile`).
  Keep client components as small "islands" and pass server-rendered children
  into them rather than marking whole sections as client.
- Client effects must clean up after themselves (remove listeners, cancel
  `requestAnimationFrame`), respect `prefers-reduced-motion`, and never cause
  hydration mismatches (no `window` access during render).
- Shared chrome (Header, AvailabilityTab) is rendered once in
  `app/layout.tsx`, not per page.
- Images use `next/image` with real `width` and `height` (or `fill` with a
  sized parent) and descriptive `alt` text; decorative images use `alt=""`.
  Only the main above-the-fold image gets `priority`.
- Fonts load through `next/font/google`, exposed as CSS variables. No
  `<link>` tags to Google Fonts.
- Internal links use `next/link`; links to home-page sections use the
  `/#section-id` form so they work from any page. External links use `<a>`
  with `target="_blank" rel="noopener noreferrer"`.
- Every page exports `metadata` (or `generateMetadata`) with a title,
  description and Open Graph data.
- Keep pages static by default. Don't add dynamic rendering, `cookies()` or
  `headers()` unless a feature truly needs it.

## Styling

- Tailwind CSS v4 only. Design tokens are defined once in `app/globals.css`
  under `@theme` and used through Tailwind classes; no hardcoded hex values,
  pixel font sizes or arbitrary colours in components.
- Use the token names exactly as listed in `UI Context.md` (`bg-dark-surface`,
  `text-bone`, `border-ink/15`, `text-display-hero`, `px-margin`,
  `py-section`). Add a new token to `@theme` before using a new value.
- Follow the border radius scale in `UI Context.md`: `rounded-full` for pills,
  `rounded-md` for cards and panels, `rounded-lg` for feature tiles and
  overlays.
- Theme styling (dark/light) comes from `lib/theme.ts` through a `theme` prop;
  don't repeat dark/light class sets inside components.
- Merge class names with `cn()` from `lib/utils.ts`; every reusable component
  accepts a `className` prop.
- Mobile-first: write the mobile class first, then override at `md:` for
  tablet and `xl:` for desktop (`lg:` only for the 12-column splits that begin
  at 1024px). Mobile and desktop are locked designs; tablet-only values use
  `md:` together with `max-xl:` when they must not reach desktop (e.g.
  `md:max-xl:text-balance`).
- Tap targets are at least 44px. Use `tap-area-mobile` or `tap-area-down` for
  links shorter than 44px; they cover mobile and tablet (below 1280px) and
  don't move the layout.
- Pointer effects use pointer events and check `pointerType === "mouse"`, so
  a touch tap never leaves an effect stuck (see `HeroTile`).
- Arbitrary values (`min-h-[1024px]`, `translate-x-[3px]`) are allowed only
  when they come straight from the design and no token fits.
- Global CSS is limited to tokens, base styles and the shared motion classes
  (`.reveal-blur`, `.editorial-link`, `.thread-path`). Everything else is
  Tailwind.
- Format with Prettier and `prettier-plugin-tailwindcss` so class order stays
  consistent.

## Accessibility

- Use semantic HTML: one `<h1>` per page, headings in order, `<nav>`,
  `<main>`, `<section>` with an `id`, `<article>` for projects, `<dl>` for
  label/value lists.
- Keep the design's aria labels. Decorative SVGs, arrows and dots get
  `aria-hidden="true"`.
- Every interactive element is reachable by keyboard and has a visible focus
  style (`focus-visible:` ring or outline in the accent colour).
- Text must meet WCAG AA contrast against its section background; check muted
  text (`/60`, `muted-*`) on both themes.
- All motion respects `prefers-reduced-motion: reduce`.

## Performance

- Target Lighthouse 90+ in every category on mobile and desktop.
- Ship as little client JavaScript as possible; no animation library unless a
  feature needs one (prefer CSS transitions, then GSAP if required).
- Images live in `public/images/`, are sized close to their display size, and
  are served through `next/image`.
- Don't import large libraries for small jobs; check bundle impact before
  adding a dependency.

## API Routes

The site currently has no API routes: contact is an email link and all
content is static. If one is added (e.g. a contact form):

- Put it in `app/api/<name>/route.ts` with one responsibility per route.
- Validate and parse the request body with a schema before any logic runs.
- Return a consistent response shape: `{ ok: true, data }` or
  `{ ok: false, error: { code, message } }`, with the matching HTTP status.
- Keep secrets in environment variables (never in client code or the repo),
  and rate-limit any public endpoint.
- Prefer Server Actions for simple form submissions from the site's own pages.

## Data and Storage

- No database or CMS. Content lives in typed files in `data/`
  (`projects.ts`, `site.ts`) and is imported by Server Components.
- One source of truth per piece of content: a project's title, links and stack
  are defined once in `data/projects.ts` and reused by the home page, the case
  study and any listing.
- Static assets (images, CV PDF, OG image) live in `public/`; reference them
  by absolute path (`/images/hero.png`).
- Never commit secrets. Environment variables go in `.env.local`, which is
  git-ignored; document required variables in `.env.example`.
- Design exports in `stitch/` are reference only. They are never imported or
  served.

## File Organization

- `app/` — routes, `layout.tsx`, `globals.css` and metadata. Pages only
  compose sections; no large markup lives here.
- `components/ui/` — generic, reusable building blocks (Section, Button,
  EditorialLink, Card, Badge, Chip, DisplayHeading, Statement, MonoLabel,
  ProjectCard). No page copy; everything comes through props.
- `components/layout/` — site-wide chrome: Header, AvailabilityTab, Footer.
- `components/sections/<page>/` — sections that belong to one page (e.g.
  `home/Hero.tsx`, `lumiere-couture/Process.tsx`).
- `data/` — typed content files and their exported types.
- `lib/` — helpers and shared logic (`utils.ts` with `cn()`, `theme.ts`).
- `types/` — types shared across several modules.
- `public/images/` — images; `public/` — other static files (CV, favicon,
  OG image).
- `stitch/` — Google Stitch HTML exports, one file per page. Reference only.

### Naming

- Components: PascalCase file and export (`ProjectCard.tsx`, named export
  `ProjectCard`). One component per file.
- Hooks: `useSomething.ts`; helpers and data: camelCase (`theme.ts`,
  `projects.ts`).
- Route folders: kebab-case (`app/work/lumiere-couture/`).
- Prefer named exports, except where Next.js requires a default export
  (`page.tsx`, `layout.tsx`).

## Git

- Small, focused commits, written in the Conventional Commits style
  (`feat: add ProjectCard`, `fix: hero tile tilt on Safari`,
  `refactor: extract Section component`).
- One feature or page per branch; merge only when type check, lint and build
  pass.