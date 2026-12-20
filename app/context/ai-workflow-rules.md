# AI Workflow Rules

## Approach

Build this portfolio incrementally with a spec-driven workflow. The context
files define what to build, how it should look, how to write it and how it
fits together, and the progress tracker records where we are:

| File                      | Defines                                              |
| ------------------------- | ---------------------------------------------------- |
| `overview.md`             | What we're building: goals, user flow, features, scope, success criteria |
| `UI Context.md`           | How it looks: tokens, type scale, radii, layout patterns, motion, icons |
| `Code Standards.md`       | How code is written: TypeScript, Next.js, styling, accessibility, naming |
| `Architecture Context.md` | How it fits together: stack, routes, boundaries, storage, invariants |
| `progress-tracker.md`     | Current state: completed units, the unit in progress, open questions |
| `stitch/*.html`           | The visual source of truth for each page             |

Always implement against these files and the Stitch exports. Do not infer,
invent or "improve" behaviour or visuals that they don't define. When the
Stitch design and a context file disagree, stop and ask which one is right.

## Scoping Rules

- Work on one feature unit at a time. A unit is one of these:
  - Project setup: tokens in `globals.css`, fonts, `lib/utils.ts`,
    `lib/theme.ts`.
  - Shared layout: `Header`, `AvailabilityTab`, `Footer`.
  - A set of related `components/ui/` building blocks.
  - One page section (e.g. Hero, Selected Work, About).
  - One data file and the components that read it.
  - One new page, built section by section.
- Prefer small, verifiable increments over large speculative changes.
- Do not combine unrelated system boundaries in a single step (e.g. a new
  page and a refactor of shared `ui/` components).
- Build in this order for each new page: data and types → any missing `ui/`
  components → sections → page composition → metadata.
- Reuse existing `components/ui/` and `components/layout/` pieces before
  creating new ones.

## When to Split Work

Split an implementation step if it combines:

- Changes to shared `components/ui/` and work on a specific page. Update the
  shared component first, check the pages that already use it, then build the
  page.
- More than one page or more than one unrelated section.
- Design-token changes (`globals.css`) and component work.
- A new dependency or architecture change and feature work.
- Behaviour not clearly defined in the context files or the Stitch design.

If a change can't be checked quickly against the Stitch design and the
three checks (type check, lint, build), the scope is too broad. Split it.

## Handling Missing Requirements

- Do not invent product behaviour, copy, links or visuals that aren't defined
  in the context files or the Stitch exports.
- Keep design placeholders exactly as written (e.g. "I usually reply within
  [X] hours", generic social URLs). Never replace them with made-up content.
- If a requirement is ambiguous, ask me, then record the decision in the
  relevant context file before implementing.
- If a requirement is missing (e.g. part of a design didn't export, or a link
  target is unknown), add it as an open question in `progress-tracker.md` and
  continue with the parts that don't depend on it.
- If the Stitch export contains a comment or annotation describing behaviour
  that isn't implemented in its code (e.g. the "scroll-linked hero thread"),
  don't build it. Note it as an open question.

## Protected Files

Do not modify the following unless explicitly instructed:

- `stitch/*` — Google Stitch design exports (read-only reference).
- `feature-specs/*` — page specs written by me. Implement them as written;
  don't tick off their checklists or edit them. Record progress, results and
  open questions in `progress-tracker.md` instead. If a spec looks wrong or
  incomplete, tell me and propose the change.
- `public/images/*` and other files in `public/` — original assets supplied by
  me. Don't replace, rename, compress or delete them.
- The context files: `overview.md`, `UI Context.md`, `Code Standards.md`,
  `Architecture Context.md` and this file. Propose changes and wait for my OK,
  except for the sync updates described below once I've approved a decision.
- `AGENTS.md` — only add to it when I ask.
- `.env*` files — never read their values into code or output, never commit
  them.
- `package.json` dependencies and `tsconfig.json` / ESLint / Prettier config:
  don't add, remove or upgrade without asking first.
- Anything in `node_modules/` or other third-party internals.

## Git

- Never commit, push, merge, delete branches or create branches unless I
  explicitly ask.
- When a unit is done, suggest a commit message in the Conventional Commits
  style (e.g. `feat: add Hero section`) instead of committing.
- For large or risky units (a full page, a shared-component refactor, a
  dependency upgrade), remind me to start a new branch before beginning.

## Keeping Docs in Sync

Once I approve a change, update the relevant context file in the same unit
whenever implementation changes:

- Routes, folders, boundaries or dependency direction → `Architecture Context.md`
- Storage decisions (new content files, assets, any database) → `Architecture Context.md`
- New or changed design tokens, components or layout patterns → `UI Context.md`
  and `components/ui/README.md`
- Code conventions or standards → `Code Standards.md`
- Feature scope, goals or success criteria → `overview.md`
- Progress and open questions → `progress-tracker.md` (always)

## Before Moving to the Next Unit

1. The current unit works end to end within its defined scope, and every link
   it adds goes to the right place.
2. It matches the Stitch design at desktop (1440px), including hover states
   and reduced-motion behaviour, and nothing breaks at 375px. Only check
   against a mobile design once its Stitch export exists in `stitch/`.
3. No invariant in `Architecture Context.md` was violated, and the code
   follows `Code Standards.md`.
4. `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass with zero
   errors.
5. `progress-tracker.md` reflects the completed work and any new open
   questions.
6. You've given me a short summary (what changed, which files, anything you
   couldn't match 1:1) and a suggested commit message, and I've confirmed
   before you start the next unit.