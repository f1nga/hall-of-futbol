# Hall of Fútbol

[![CI](https://github.com/f1nga/hall-of-futbol/actions/workflows/ci.yml/badge.svg)](https://github.com/f1nga/hall-of-futbol/actions/workflows/ci.yml)

**Every champion. Every legend. One hall.**

Hall of Fútbol is an informational reference archive of football's greatest honours: club competitions (domestic, continental and worldwide), national-team tournaments and individual awards. It is a hall of fame for the sport. There are no live scores, match results or player statistics.

Each category index lists its halls, with those that don't have a page yet marked "Coming soon". The archive is built to grow to dozens more without code changes.

> Independent fan project. Not affiliated with FIFA, any confederation, league, club or award organiser.

## URLs

Halls are addressed as `/{category}/{region?}/{slug}`. The region is the country, and only for domestic halls. Every other hall has none: worldwide and continental halls of any category, and awards. A hall's confederation is a field, never a URL segment.

| Path                       | Example                                            | Status      |
| -------------------------- | -------------------------------------------------- | ----------- |
| `/`                        | Home                                               | ✅ Live     |
| `/halls`                   | Index of every hall                                | Coming soon |
| `/club`, `/national-teams` | Category indexes: worldwide, continental, domestic | ✅ Live     |
| `/awards`                  | Category index: major and other awards             | ✅ Live     |
| `/club/{slug}`             | `/club/champions-league`                           | ✅ Live     |
| `/club/{country}/{slug}`   | `/club/spain/la-liga`                              | Coming soon |
| `/national-teams/{slug}`   | `/national-teams/world-cup`                        | ✅ Live     |
| `/awards/{slug}`           | `/awards/ballon-dor`, `/awards/golden-shoe`        | ✅ Live     |

Hrefs are generated from each hall's data (`src/lib/halls/href.ts`), and the build fails if two halls resolve to the same URL (that is, if two halls of a category share a slug). A category gets its index (`src/pages/[category]/index.astro`), and loses its "Coming soon" badge in the navigation, once it has a live hall. Links to pages that don't exist yet resolve to the on-brand 404 page.

## Stack

- [Astro](https://astro.build) 7 with static output, content collections and no UI framework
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

| Script              | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `pnpm dev`          | Start the dev server                                            |
| `pnpm dev:fresh`    | Dev server with a fresh content cache (after any schema change) |
| `pnpm build`        | Build the static site into `dist/`                              |
| `pnpm preview`      | Serve the production build locally                              |
| `pnpm check`        | Type-check `.astro` and `.ts` files (`astro check`)             |
| `pnpm lint`         | Run ESLint (fails on any warning)                               |
| `pnpm lint:fix`     | Run ESLint and apply automatic fixes                            |
| `pnpm format`       | Format everything with Prettier                                 |
| `pnpm format:check` | Check formatting without writing                                |

### Environment

| Variable   | Purpose                                                                                                                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL` | Production origin used for canonical URLs, Open Graph tags, the sitemap and `robots.txt`. Defaults to a placeholder (`https://hall-of-futbol.example`) until a domain is chosen. |

```bash
SITE_URL=https://example.com pnpm build
```

## Adding a hall

Create one file in `src/content/halls/`, named after the hall's id (for example `copa-america.yaml`). Nothing else changes: navigation, counts, the category indexes, the home grid (if `featured`) and the timeline all derive from the collection.

```yaml
name: Copa América
shortName: Copa América
category: national-team # club | national-team | individual-award
scope: continental # domestic | continental | worldwide
confederation: CONMEBOL # required for continental competitions; awards have none
type: tournament # league | cup | super-cup | league-cup | tournament | award
gender: men
since: 1916 # year the first season or edition started
firstEdition: '1916' # display form, e.g. "1955–56"
firstAwardedYear: 1916 # year of the first final or award
status: active # active | defunct (defunct needs endYear)
description: One line for the hall card.
sources: # where every fact was verified: governing body first, then a cross-check
  - https://www.conmebol.com/copa-america/
  - https://en.wikipedia.org/wiki/Copa_Am%C3%A9rica
publication: coming-soon # coming-soon | live
featured: false
order: 2 # position within its category
```

Optional fields: `slug` (defaults to the file name and only needs to be unique within its URL parent; a hall's entry id is always its file name, which is what editions use in their `hall` field and folder name), `country` (required for domestic halls: the id of a file in `src/content/countries/`, whose confederation the hall inherits), `tier` (`major` by default, or `other`: the hall's editorial importance, which groups the awards index and fills the "Other trophies" section of a category that has one), `focus` (awards only), `endYear`, `formerNames`, `firstAwardedNote` (timeline text) and `icon` (overrides the category icon). A hall that is only a name in its category index (`publication: coming-soon`) needs just the structural fields (names, category, scope, confederation, type, gender, publication, featured and order); `since`, `firstEdition`, `firstAwardedYear`, `status`, `description` and `sources` become required when it goes `live`. The schema in `src/content/schemas/hall.ts` rejects inconsistent combinations, such as a continental competition without a confederation or an award with one.

**Only add verified facts.** If a year or name can't be confirmed, leave the field out or don't add the hall yet. What counts (editions, start years) follows the governing body's official records; former names and their dates need two independent reputable sources, both listed in `sources`. See `CLAUDE.md`.

### Countries and confederations

Each country is one file in `src/content/countries/` (`name` and `confederation`); its file name is the URL segment of its domestic halls. Confederation labels, order and publication live in `src/data/confederations.ts`. A confederation marked `coming-soon` shows a "more competitions" note on the index.

### Clubs, national teams, players, editions and hall pages

Each club is one file in `src/content/clubs/` (`name`, `country`: the id of the country file it plays in today, and two `colors`). Its crest is `public/crests/{id}.svg` (the official crest, added manually by the owner); until that file exists, an original shield in the club's colours with its initials is drawn instead.

Each national team is one file in `src/content/national-teams/` (`name`, `country` and optional `historicalNames` with `sources`), e.g. Germany played as West Germany from 1950 to 1990. Its flag is `public/flags/{id}.svg` (see Credits), with the same initials shield as fallback.

Each edition is one file in `src/content/editions/{hall}/{season}.yaml` (`hall`, `season`, `year`, `winner`, `runnerUp`, `score`, `venue`, plus optional `hosts`, `neutralVenue` and `decidedBy: final-round`). Finalists are club ids in club halls and national-team ids in national-team halls; the wrong kind or a typo fails the build.

Each player is one file in `src/content/players/` with only a `name`, the common name of their English Wikipedia article. Award editions have no final: they list `winners` instead, each with a `player`, the `club` of the moment and the `nation` the sources give for that edition (plus `goals`, and `points` where the award ranks by them). A shared award lists several winners.

Every hall with `publication: live` gets a page at its href (`src/pages/[category]/[...hall].astro`) with key figures, the participants with the most titles and every champion, by decade or (with `grouping: none`) in one grid, with the hall's `notHeld` years in place. All of it is derived from its editions.

## Project structure

```text
src/
├── components/
│   ├── champions/    # ChampionCard, AwardCard, ChampionGrid, MostTitles (hall pages)
│   ├── category/     # category index sections (header, scope, region)
│   ├── hall/         # hall page header and key figures
│   ├── halls/        # HallCard, HallGrid, HallTicketRow, HallTicketList (reusable)
│   ├── home/         # home-only sections (Hero + stadium/, FeaturedHalls, Timeline, ClosingCta)
│   ├── layout/       # Footer, Wordmark, SkipLink
│   ├── navigation/   # Header, MobileNav, NavComingSoon
│   ├── participants/ # ParticipantBadge (crest or flag) and its initials shield
│   └── ui/           # generic pieces (Button, Badge, Icon, SectionHeading, …)
├── config/site.ts    # site identity and disclaimer only
├── content/
│   ├── clubs/        # one YAML file per club
│   ├── countries/    # one YAML file per country
│   ├── editions/     # one YAML file per edition, by hall
│   ├── halls/        # one YAML file per hall
│   ├── national-teams/ # one YAML file per national team
│   ├── players/      # one YAML file per player
│   └── schemas/      # Zod schemas for the collections
├── content.config.ts # collection definitions
├── data/             # data only: categories, confederations, navigation, page copy
├── layouts/          # BaseLayout (head, SEO meta, header/footer)
├── lib/              # pure, typed helpers by domain (halls/, editions/, clubs/, national-teams/, players/, participants/, countries/, navigation/, format/, layout/)
├── pages/            # mirrors the URL structure
├── styles/global.css # Tailwind import and design tokens
└── types/            # domain and copy types (taxonomy tuples live in types/hall.ts)
```

Path aliases (see `tsconfig.json`): `@/components/*`, `@/config/*`, `@/content/*`, `@/data/*`, `@/layouts/*`, `@/lib/*`, `@/styles/*`, `@/types/*`.

## Credits

National-team flags in `public/flags/` are the 4:3 SVGs of [flag-icons](https://github.com/lipis/flag-icons) 7.6.0, renamed to team ids. They are used under the MIT License:

> The MIT License (MIT)
>
> Copyright (c) 2013 Panayiotis Lipiridis
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The flags of the Soviet Union and of the SFR Yugoslavia (1946–1992), which `flag-icons` does not have, come from Wikimedia Commons ("Flag of the Soviet Union.svg" and "Flag of Yugoslavia (1946-1992).svg"). Both are in the public domain; they were adapted to 4:3 and optimised with SVGO.

## Conventions

The short version lives in [`CLAUDE.md`](CLAUDE.md) (full agent playbook: [`AGENTS.md`](AGENTS.md)). Cursor content workflows: `.cursor/skills/` (`add-hall`, `add-editions-era`, `add-national-flag`); YAML/flag reminders: `.cursor/rules/`. Key points:

- **Nothing assumes a fixed number of halls or categories.** Counts, labels and lists are derived from the collection.
- **Content stays out of markup.** Copy lives in `src/data/`, halls in `src/content/`, and transformations (sorting, grouping, counting) in `src/lib/`. Every exported data object `satisfies` a named type from `src/types/`.
- **Design tokens** (colours, fonts, type scale, spacing, effects) live in the `@theme` block of `src/styles/global.css`. The concept is _a stadium at night_: navy sky, floodlit gold and mowed pitch-green turf.
- **Images.** Club crests are the official SVGs, added manually by the owner; flags come from `flag-icons` or public-domain Wikimedia Commons files (see Credits). No competition emblems, trophy photos or player images.
- **Accessibility:** semantic landmarks, one `<h1>` per page, visible focus states, AA contrast, `prefers-reduced-motion` respected, no horizontal scroll at 360px.
- **Git:** small [Conventional Commits](https://www.conventionalcommits.org), one concern each, every commit builds. CI must be green before merging.
