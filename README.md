# Hall of Fútbol

[![CI](https://github.com/f1nga/hall-of-futbol/actions/workflows/ci.yml/badge.svg)](https://github.com/f1nga/hall-of-futbol/actions/workflows/ci.yml)

**Every champion. Every legend. One hall.**

Hall of Fútbol is an informational reference archive of football's greatest honours: the winners of every edition of the **UEFA Champions League**, the **Copa Libertadores** and the **FIFA World Cup**, plus the **Ballon d'Or** and the **European Golden Shoe**. It is a hall of fame for the sport. There are no live scores, match results or player statistics.

> Independent fan project. Not affiliated with FIFA, UEFA, CONMEBOL or any award organiser.

## Status

| Route               | Page                  | Status      |
| ------------------- | --------------------- | ----------- |
| `/`                 | Home                  | ✅ Live     |
| `/champions-league` | UEFA Champions League | Coming soon |
| `/libertadores`     | Copa Libertadores     | Coming soon |
| `/world-cup`        | FIFA World Cup        | Coming soon |
| `/ballon-dor`       | Ballon d'Or           | Coming soon |
| `/golden-shoe`      | European Golden Shoe  | Coming soon |

Links to pages that don't exist yet resolve to the on-brand 404 page.

## Stack

- [Astro](https://astro.build) 7 with static output, and no UI framework
- TypeScript in strict mode (plus `noUncheckedIndexedAccess`)
- [Tailwind CSS](https://tailwindcss.com) 4 via `@tailwindcss/vite`, with design tokens in `@theme`
- Self-hosted variable fonts from [Fontsource](https://fontsource.org): **Fraunces** (display) and **Inter** (UI/body)
- `@astrojs/sitemap` plus a generated `robots.txt`
- ESLint (flat config) with `typescript-eslint` and `eslint-plugin-astro`
- Prettier with `prettier-plugin-astro` and `prettier-plugin-tailwindcss`
- pnpm, with Node from `.nvmrc` (24 LTS)

## Getting started

```bash
nvm use            # Node 24 LTS (see .nvmrc)
corepack enable    # provides the pnpm version pinned in package.json
pnpm install
pnpm dev           # http://localhost:4321
```

### Scripts

| Script              | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `pnpm dev`          | Start the dev server                                |
| `pnpm build`        | Build the static site into `dist/`                  |
| `pnpm preview`      | Serve the production build locally                  |
| `pnpm check`        | Type-check `.astro` and `.ts` files (`astro check`) |
| `pnpm lint`         | Run ESLint (fails on any warning)                   |
| `pnpm lint:fix`     | Run ESLint and apply automatic fixes                |
| `pnpm format`       | Format everything with Prettier                     |
| `pnpm format:check` | Check formatting without writing                    |

### Environment

| Variable   | Purpose                                                                                                                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL` | Production origin used for canonical URLs, Open Graph tags, the sitemap and `robots.txt`. Defaults to a placeholder (`https://hall-of-futbol.example`) until a domain is chosen. |

```bash
SITE_URL=https://example.com pnpm build
```

## Project structure

```text
.
├── .github/workflows/ci.yml   # check, lint, format:check and build on every push/PR
├── public/
│   ├── favicon.svg
│   └── og-image.png           # 1200×630 social preview
└── src/
    ├── components/
    │   ├── home/              # sections used only on the home page
    │   │   ├── Hero.astro, HeroVisual.astro
    │   │   ├── KeyNumbers.astro
    │   │   ├── HallsGrid.astro, HallCard.astro
    │   │   ├── Timeline.astro
    │   │   └── ClosingCta.astro
    │   ├── layout/            # Header, MobileNav, Footer, Wordmark, SkipLink
    │   └── ui/                # Button, Badge, Container, SectionHeading, Icon, LogoMark
    ├── config/
    │   └── site.ts            # site identity, the five halls (routes, names, "since"), nav, disclaimer
    ├── data/
    │   ├── home.ts            # typed home-page copy, key numbers and milestones
    │   └── not-found.ts       # 404 copy
    ├── layouts/
    │   └── BaseLayout.astro   # <html>, <head>, SEO/OG/Twitter meta, font preloads, header/footer slots
    ├── pages/
    │   ├── index.astro
    │   ├── 404.astro
    │   └── robots.txt.ts
    └── styles/
        └── global.css         # Tailwind import, design tokens (@theme), base styles, utilities
```

Path aliases (see `tsconfig.json`): `@/components/*`, `@/layouts/*`, `@/config/*`, `@/data/*`, `@/styles/*`, `@/assets/*`.

## Conventions

### Content and data

- **One source of truth.** Each hall's name, short name, route, kind, founding year (`since`), first edition and description live in `src/config/site.ts`. Navigation, the halls grid, the key numbers and the timeline all derive from it.
- **Content stays out of markup.** Copy, numbers and years belong in `src/config/` or `src/data/`, not hard-coded in components.
- **Accuracy first.** Only stable, verifiable founding facts are used for now. No "latest winner" or record figures until there's a proper data layer. If a fact can't be verified, leave it out.

### Design system

The concept is _a museum trophy room at night_: near-black navy, warm gold accents, off-white text and a muted pitch green used sparingly.

- All colours, fonts, type scale, spacing and effects are tokens in the `@theme` block of `src/styles/global.css` (`ink-*`, `gold-*`, `ivory-*`, `mist-*`, `pitch-*`, `font-display`, `text-display-*`, `shadow-glow`, …). Components only use these utilities.
- Shared decorative utilities: `container-page`, `eyebrow`, `text-gradient-gold`, `bg-spotlight`, `bg-stars`, `rule-gold`.
- Icons and illustrations are original inline SVGs. **Never** use official logos, competition emblems, trophy photos or player images.
- Dark theme only (for now).

### Components

- Small, focused `.astro` components with a typed `Props` interface.
- `ui/` holds generic building blocks, `layout/` holds site chrome and `home/` holds home-only sections.
- No client-side framework. The only JavaScript is the mobile menu toggle.

### Accessibility and performance

- Semantic landmarks, one `<h1>` per page, logical heading order, a skip link and visible `:focus-visible` rings.
- Text colours meet WCAG AA on the dark background. Decorative SVGs are `aria-hidden`.
- Animations are subtle and disabled under `prefers-reduced-motion`.
- Fonts are self-hosted, and the Latin subsets used above the fold are preloaded.

### Git

- [Conventional Commits](https://www.conventionalcommits.org): `feat(home): …`, `fix(layout): …`, `chore: …`, `docs: …`, `ci: …`.
- Small, logical commits. CI must be green before merging.
