# AGENTS.md

Guidance for AI coding agents and contributors working in this repository.

## Project Overview

Beyond AI Initiative website — a Next.js 16 + Payload CMS 3 application using PostgreSQL. The site is a civic platform for AI governance in Africa, featuring events, articles, newsletter, conference pages, and sponsor/volunteer forms. See `REQUIREMENTS.md` for full feature spec.

## Commands

```bash
bun dev                  # Start dev server (localhost:3000)
bun run build             # Production build (Next.js + Payload)
bun start                # Serve production build
bun lint                 # ESLint check
bun lint:fix             # ESLint autofix
bun run test:int             # Integration tests (Vitest, tests/int/**/*.int.spec.ts)
bun run test:e2e             # E2E tests (Playwright, tests/e2e/)
bun test                 # Run both int + e2e
bun payload generate:types       # Regenerate payload-types.ts after schema changes
bun payload generate:importmap   # Regenerate import map after creating/modifying admin components
bun payload migrate:create       # Create a new database migration
bun payload migrate              # Run pending migrations
```

Type-check without emitting: `npx tsc --noEmit`

## Architecture

### Payload CMS + Next.js (single instance)

Payload and Next.js run together in one server. The Payload admin panel is at `/admin`, the frontend website at `/`.

**Config entry:** `src/payload.config.ts` — defines collections, globals, plugins, database adapter (Postgres), and jobs.

### Route Groups

- `src/app/(frontend)/` — Public website routes (pages, posts, search, sitemaps)
- `src/app/(payload)/` — Payload admin panel and API routes (`/admin`, `/api/*`, `/api/graphql`)

### Collections

| Collection | Purpose                                                                          |
| ---------- | -------------------------------------------------------------------------------- |
| Pages      | CMS-managed pages with layout builder (hero + blocks) and draft/publish workflow |
| Posts      | Blog/articles with Lexical rich text, categories, authors, draft/publish         |
| Media      | Upload collection for images/assets with focal point support                     |
| Categories | Taxonomy with nested docs support                                                |
| Users      | Auth-enabled, access to admin panel                                              |

### Globals

- **Header** — Nav links
- **Footer** — Footer nav and content

### Plugins

Configured in `src/plugins/index.ts`:

- `redirectsPlugin` — URL redirects
- `nestedDocsPlugin` — Category nesting
- `seoPlugin` — SEO meta fields on pages/posts
- `searchPlugin` — Search indexing for posts

### Layout Builder Pattern

Pages use a `layout` blocks field with block types registered in `src/collections/Pages/index.ts` (`CallToAction`, `Content`, `MediaBlock`, `Archive`, plus the bespoke section and form blocks). Posts use inline Lexical blocks: `Banner`, `Code`, `MediaBlock`. Block configs live in `src/blocks/*/config.ts`, components in `src/blocks/*/Component.tsx`.

Rendered via `src/blocks/RenderBlocks.tsx`.

### Hero System

Pages have a hero field with variants: `PageHero`, `HeroCarousel`, `FeaturedEvent`. Config at `src/heros/config.ts`, rendered by `src/heros/RenderHero.tsx`.

### Key Directories

- `src/access/` — Access control functions (`authenticated`, `anyone`, `authenticatedOrPublished`)
- `src/hooks/revalidate.ts` — all cache revalidation: `revalidateRoutedDoc` (pages/posts/events: publish, unpublish, slug change, delete), `revalidateOnChange` (unrouted collections), `revalidateGlobal`. New collections/globals with frontend output use these, not hand-rolled hooks
- `src/utilities/queryBySlug.ts` — the one draft-aware, request-deduped slug lookup for pages/posts/events (`overrideAccess` only in draft mode); `decodeSlug` returns null on malformed encoding
- `src/fields/` — Reusable field configs (`defaultLexical`, `link`, `linkGroup`)
- `src/components/ui/` — shadcn/ui components
- `src/utilities/` — Shared utilities (URL helpers, meta generation, etc.)
- `src/search/` — Search sync hooks and field overrides
- `src/endpoints/seed/` — Database seeding data

### Path Aliases

- `@/*` → `src/*`
- `@payload-config` → `src/payload.config.ts`

### Styling

- Tailwind CSS v4 with `@tailwindcss/typography` and `tw-animate-css`
- shadcn/ui components in `src/components/ui/` (configured via `components.json`, utils alias points to `@/utilities/ui`)
- Fonts in `src/app/(frontend)/layout.tsx`: body text and headings (`--font-sans`, `--font-heading`) are Luxe Uno, self-hosted from `src/app/(frontend)/fonts/` (no 500 weight, so `font-medium` renders Regular), and `font-mono` (eyebrow labels, datelines) is Geist Mono.
- Design tokens live in `globals.css`: light and neutral — white/cool-grey surfaces, near-black text, grey hairlines (dashed in article lists). The original brand gold (`--gold` = `oklch(82% 0.17 85deg)`, `bg-primary`) fills primary buttons and small markers; `text-primary-deep` (deep gold) is for large heading accents only. Never gold section backgrounds or small gold text on white. Sharp corners (`--radius: 0`).
- Section surfaces: `<Section tone="default|muted|ink">` (`src/components/Section`). The `.tone-ink` / `.tone-muted` classes re-scope the semantic tokens, so components use `text-foreground`, `text-muted-foreground`, `border-border` once and adapt. CMS `background` options map through `toneFromBackground` (`primary`/`secondary` → muted grey, `dark` → ink). Dark (ink) is reserved for the home hero banner, featured event panel, conference hero and closing CTA bands.
- Shared primitives: `SectionHeader`/`Eyebrow` (strips legacy `[BRACKET]` labels), `ButtonLink`/`CtaGroup` (external links get new-tab + sr-only text), `Highlight` (renders `headingAccent` in deep gold), `Reveal` (CSS scroll-driven, no JS), `MediaPlaceholder`, `Events/EventFeature` + `Events/EventRow` (event layouts), `ArticleEntry` (text-only article list item), `ConferenceHero` (countdown + marquee).
- Type utilities: `text-display` (home hero), `text-hero` (page h1), `text-section`, `text-title`, `text-lead`; `.eyebrow` and `.dateline` label styles. Headings are sentence case — no `uppercase` on headings.
- Event helpers: `src/utilities/eventMeta.ts` (labels, venue, `isUpcoming` by date — don't trust `eventStatus` alone).
- Site Settings colour overrides are hidden and ignored (`getThemeStyle` only applies radius/container width) so contrast stays guaranteed.
- No dark mode.

### Database

PostgreSQL via `@payloadcms/db-postgres`. In dev, `push: true` auto-syncs schema. For production, create and run migrations explicitly.

## Payload CMS Rules

- **Always pass `req`** to nested Payload operations in hooks for transaction safety
- **Set `overrideAccess: false`** when passing `user` to Local API calls
- **Run `generate:types`** after any collection/global schema change
- **Run `generate:importmap`** after creating or modifying admin components
- Admin components are referenced by **file path strings** (not imports) in config
- Use `context` flags to prevent infinite hook loops
- Ensure roles exist when modifying collections/globals with access controls

## Testing

- Integration tests: `tests/int/**/*.int.spec.ts` (Vitest + jsdom)
- E2E tests: `tests/e2e/` (Playwright, Chromium only)
- Test helpers: `tests/helpers/`

## Integrations

- **Luma** — Event registration (embed or link)
- **Mailchimp** — Newsletter subscription (direct API integration)

## Code comments

- Remove all explanatory code comments

Further reading:

- [ARCHITECTURE.md](./ARCHITECTURE.md) — system design
- [REQUIREMENTS.md](./REQUIREMENTS.md) — feature spec
- [SECURITY.md](./SECURITY.md) — security posture
- [Payload docs](https://payloadcms.com/docs) — framework reference

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
