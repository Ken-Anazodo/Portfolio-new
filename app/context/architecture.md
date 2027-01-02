# Architecture Context

The portfolio site of Kenneth Anazodo ("The Clan Chief") is a static,
content-driven Next.js site. It has no backend, database or user accounts: every
page is prerendered at build time from typed content files and served from
Vercel's CDN. Pages are converted from Google Stitch designs into reusable
components. Read this together with `overview.md`, `UI Context.md` and
`Code Standards.md`.

## Stack

| Layer          | Technology                              | Role                                                         |
| -------------- | --------------------------------------- | ------------------------------------------------------------ |
| Framework      | Next.js (App Router) + TypeScript (strict) | Routing, server rendering, static generation, metadata    |
| UI             | React Server Components + Tailwind CSS v4 | Markup and styling; design tokens defined once in `@theme` |
| Components     | Custom components in `components/ui/`   | Reusable building blocks; no third-party component library  |
| Class helpers  | `clsx` + `tailwind-merge` (`cn()`)      | Combining and overriding class names safely                  |
| Fonts          | `next/font/google` (Archivo, Inter Tight, IBM Plex Mono) | Self-hosted fonts, no layout shift          |
| Images         | `next/image`                            | Resizing, modern formats, lazy loading                       |
| Motion         | CSS transitions + small client components | Reveals, link wipes, hero tile tilt; no animation library yet |
| Content        | Typed TypeScript files in `data/`       | Single source of truth for projects and site copy            |
| Auth           | None                                    | The site is fully public                                     |
| Database       | None                                    | All content ships with the code                              |
| Hosting        | Vercel                                  | Builds from `main`, serves from the CDN, preview link per branch |
| Quality checks | `tsc --noEmit`, ESLint, Prettier (+ Tailwind plugin) | Type safety, lint rules, consistent formatting  |
| Design source  | Google Stitch HTML exports in `stitch/` | Reference for converting each page; never shipped            |

## Routes and Rendering

| Route                     | Source                              | Rendering |
| ------------------------- | ----------------------------------- | --------- |
| `/`                       | `app/page.tsx` (home page)          | Static    |
| `/work/lumiere-couture`   | `app/work/lumiere-couture/page.tsx` (case study) | Static |
| Future pages              | One folder per route in `app/`      | Static by default |

- Every route is statically generated at build time. Nothing is rendered per
  request.
- Pages are Server Components. Interactivity is limited to small client
  "islands" (currently `HeroTile` and `HeaderNav`) inside server-rendered
  pages.
- Home-page sections are reached with anchor links (`/#capabilities`,
  `/#selected-work`, `/#about`, `/#contact`), so they work from any page.
- Other projects link out to their live sites or GitHub repos; only Lumière
  Couture has an internal case study page.
- Under `/work/`, `HeaderNav` (a small client component in `components/layout/`)
  swaps the home nav links for the case-study links (`caseStudyNavLinks` in
  `data/site.ts`). The header itself stays in `app/layout.tsx`.
- Case-study pages reuse `components/sections/home/Contact` (with a
  `backToTopHref` prop) for their closing Contact and Footer.

## System Boundaries

- `app/` owns routing, `layout.tsx` (fonts, metadata, shared chrome),
  `globals.css` (design tokens and global motion classes) and page metadata.
  Pages only compose sections.
- `components/layout/` owns site-wide chrome rendered on every page: `Header`
  (with the `HeaderNav` client island), `AvailabilityTab` and `Footer`.
- `components/ui/` owns generic, reusable building blocks (`Section`,
  `Button`, `EditorialLink`, `Card`, `Badge`, `Chip`, `DisplayHeading`,
  `Statement`, `MonoLabel`, `ProjectCard`, `SnapshotCard`, and the case-study pieces
  `BrowserFrame`, `PhoneFrame`, `ProcessSteps` and `FigureCaption`). They
  contain no page copy and get everything through props.
- `components/sections/<page>/` owns sections belonging to one page (e.g.
  `home/Hero.tsx`, `lumiere-couture/Process.tsx`). They combine `ui/`
  components with content from `data/`.
- `data/` owns all content and its types: `projects.ts` (the 7 projects and their snapshot cards),
  `site.ts` (nav, social links, contact details, About info) and
  `case-studies/<slug>.ts` (one typed `CaseStudy` per case study, e.g.
  `lumiere-couture.ts`; copy, screens and image paths). A case study's
  "next project" title and summary are derived from `projects.ts`.
- `lib/` owns shared logic: `utils.ts` (`cn()`), `theme.ts` (the dark/light
  class map).
- `types/` owns types shared across several modules, such as `Project` and
  `CaseStudy` (`types/case-study.ts`: hero, overview, challenge, process,
  design, outcome, next). A new case study is a new `CaseStudy` file plus a
  page that composes the same sections.
- `public/` owns static assets served as-is: `images/`, the CV PDF, favicon,
  Open Graph image.
- `stitch/` holds design references only. Nothing imports from it and it is
  never served.

### Dependency direction

Imports flow one way only:

```
app/  →  components/sections/  →  components/ui/  →  lib/
                 ↓                        ↓
               data/                    types/
```

- `components/ui/` never imports from `sections/`, `layout/`, `data/` or
  `app/`.
- `data/` never imports components.
- `components/layout/` may use `ui/`, `lib/` and `data/site.ts`.

## Storage Model

- **Typed content files (`data/`)**: all text content and structured data:
  projects (title, category, tagline, snapshot cards, stack, links), nav and
  social links, testimonials, About info, Working Together principles. Changing content
  means editing a file and redeploying.
- **Static files (`public/`)**: images (`art/` 3D tiles, `portrait.png`, case-study
  screenshots), the CV PDF, favicon and Open Graph image, served directly by
  Vercel's CDN and optimised through `next/image` where shown.
- **Design references (`stitch/`)**: one HTML export per page, kept in the
  repo for future reference only.
- **No database, CMS or blob storage.** If the site later needs editable or
  user-submitted content, adding one is an architecture change that must be
  recorded here first.

## Auth and Access Model

- There is no authentication. Every page is public and read-only.
- Nothing on the site collects or stores visitor data. Contact happens
  through a `mailto:` link and external social profiles.
- Secrets aren't needed today. If any are added (e.g. for a contact form or
  analytics), they live in environment variables (`.env.local` locally,
  project settings on Vercel), are never exposed to client code, and are
  documented in `.env.example`.
- Write access to the site is controlled through GitHub: only pushes and
  merges to `main` deploy to production.

## Invariants

1. Every page is statically renderable. No route reads cookies or headers or
   needs a per-request server unless this document is updated first.
2. Components are Server Components unless they need browser interactivity;
   client components stay small and never wrap whole sections.
3. Content lives only in `data/`. Components never hard-code page copy, and
   each piece of content is defined exactly once.
4. `components/ui/` stays generic: no page-specific text, no imports from
   `sections/`, `layout/`, `data/` or `app/`.
5. Design values come only from the tokens in `app/globals.css`; no hex
   values or ad-hoc sizes in components.
6. Shared chrome (Header, AvailabilityTab) is rendered once in
   `app/layout.tsx`, never per page.
7. Files in `stitch/` are never imported, bundled or served.
8. `main` is always deployable: nothing is merged unless `tsc --noEmit`,
   `npm run lint` and `npm run build` pass.
9. All motion respects `prefers-reduced-motion`, and every client effect
   cleans up after itself.
10. No new runtime dependency, backend service or storage layer is added
    without updating this document.