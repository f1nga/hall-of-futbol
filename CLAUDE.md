# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Hall of Fútbol is a static Astro 7 site: a reference archive of football honours (UEFA Champions League, Copa Libertadores, FIFA World Cup, Ballon d'Or, European Golden Shoe). It has no backend, no database, no UI framework and no live data. The site language is English. Only the home page and the 404 page exist so far. The five hall routes are linked from the home page but not yet implemented, so they resolve to the 404 page.

## Commands

Package manager is **pnpm** (version pinned via `packageManager`), Node 24 LTS (`.nvmrc`).

```bash
pnpm dev            # dev server on :4321 (AGENTS.md: agents should prefer `pnpm astro dev --background`,
                    # managed with `astro dev stop|status|logs`)
pnpm build          # static build into dist/
pnpm check          # astro check (type-checks .astro and .ts)
pnpm lint           # eslint, --max-warnings 0
pnpm format:check   # prettier --check (CI fails on unformatted files, including .md/.yml)
pnpm format         # prettier --write
```

There is no test suite. The definition of done is `check`, `lint`, `format:check` and `build` all passing with **zero errors and zero warnings**. That is exactly what `.github/workflows/ci.yml` runs on every push and PR. Run `pnpm format` after editing any file, since Prettier (with the astro and tailwind plugins, which also sort class names) owns formatting.

`SITE_URL` overrides the canonical origin at build time (`astro.config.mjs`). Without it, the placeholder `site.url` from `src/config/site.ts` is used.

## Architecture

**Single source of truth for halls: `src/config/site.ts`.** The `halls` array (`as const satisfies readonly Hall[]`) defines each hall's id, name, shortName, `href`, kind (`competition` | `award`), `since`, `firstEdition`, description, `icon` and `status`. Everything else is derived from it:

- `mainNav` / `footerNav` → Header, MobileNav, Footer
- HallsGrid / HallCard
- the key numbers and timeline in `src/data/home.ts`, via `getHall(id)`

"Coming soon" badges are driven by `status: 'coming-soon'`. When a hall page ships, flip its status rather than editing components. `HallId` and `IconName` unions live here too.

**Content stays out of markup.** All copy, numbers and years live in `src/config/` or `src/data/` (typed with `satisfies`), and components only render them. `data/home.ts` computes values like counts and "since" years from the config instead of hard-coding them, and groups milestones by year for the timeline.

**Design tokens: `src/styles/global.css`.** The Tailwind v4 `@theme` block defines the colour scales (`ink`, `gold`, `ivory`, `mist`, `pitch`), the fonts (`font-display` = Fraunces, `font-sans` = Inter, both self-hosted via Fontsource), the `text-display-*` scale, `--spacing-header`, `--spacing-section`, the glow shadows and the animations. Custom utilities are defined with `@utility`: `container-page`, `eyebrow`, `text-gradient-gold`, `bg-spotlight`, `bg-stars`, `rule-gold`. Use these tokens and utilities instead of raw hex values or ad-hoc sizes. The one exception is `public/favicon.svg`, which cannot read CSS variables. The site is dark theme only. The reduced-motion override is global.

**Layout:** `src/layouts/BaseLayout.astro` owns `<head>`: title pattern, description, canonical (from `Astro.site`), Open Graph and Twitter tags (default image `public/og-image.png`), and preloads of the Latin font files via `?url` imports. It renders the SkipLink, `<main id="main-content">` and named `header`/`footer` slots that default to Header/Footer. Pages pass `title`, `description` and `noindex`.

**Components:** `components/ui/` holds generic pieces with typed `Props`, `components/layout/` holds site chrome and `components/home/` holds home-only sections. Use path aliases (`@/components/*`, `@/config/*`, `@/data/*`, `@/layouts/*`, `@/styles/*`, `@/assets/*`), not relative imports. Icons are an in-house path map in `ui/Icon.astro`. Add new glyphs there and extend `IconName`.

**JavaScript:** the only client script is the mobile menu in `layout/MobileNav.astro`. It toggles `aria-expanded` and a `data-open` attribute, and closes on Escape, on link click and when the desktop breakpoint is reached. Keep the site zero-JS otherwise.

**Generated files:** `src/pages/robots.txt.ts` builds `robots.txt` from `Astro.site`, and `@astrojs/sitemap` creates the sitemap.

## Project rules

- **Data accuracy:** only stable, verifiable founding facts. No "latest winner" or record-holder numbers until a real data layer exists. If a fact can't be verified, leave it out rather than guess.
- **No trademarked or copyrighted imagery:** no official logos, competition emblems, trophy photos or player images. Only original inline SVGs.
- **Accessibility:** one `<h1>` per page, logical heading order, landmarks with `aria-labelledby`, visible `:focus-visible` rings, gold-on-dark text at AA contrast, decorative SVGs `aria-hidden`, no horizontal scroll at 360px.
- **Commits:** Conventional Commits (`feat(home): …`, `fix(layout): …`, `chore: …`, `ci: …`, `docs: …`), small and logical.
- **TypeScript pin:** TypeScript is pinned to `~6.0`, because `@astrojs/check` and `typescript-eslint` do not support TypeScript 7 yet. Don't bump it until they do. `eslint-plugin-jsx-a11y` is intentionally absent because it doesn't support ESLint 10.
