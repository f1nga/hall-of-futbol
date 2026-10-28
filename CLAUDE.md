# CLAUDE.md

Hall of Fútbol: a static Astro site, a reference archive of football honours (club competitions, national-team competitions and individual awards). No backend, no database, no UI framework. Site language: English. The archive will grow to dozens of competitions, so everything is built to scale.

## Commands

pnpm (pinned via `packageManager`), Node 24 LTS (`.nvmrc`).

    pnpm dev            # dev server :4321 (agents: prefer `pnpm astro dev --background`, see AGENTS.md)
    pnpm build
    pnpm check          # astro check
    pnpm lint           # eslint, --max-warnings 0
    pnpm format         # prettier --write (also sorts Tailwind classes)
    pnpm format:check

While working, run `pnpm format` and `pnpm check` before each commit. Run the full suite (`check`, `lint`, `format:check`, `build`) once at the end, before pushing; it must pass with zero errors and warnings (same as CI). Don't take browser screenshots.
`SITE_URL` sets the canonical origin at build time; without it a placeholder is used.

## Architecture principles

- The code mirrors the site: each area of the site has its own component folder, and `src/pages/` mirrors the URL structure.
- Organize by domain (`components/halls/`, `components/navigation/`…). Only truly generic pieces go in `components/ui/`. The same applies to `lib/` and `types/`.
- Small files with one responsibility. If a file mixes concerns or grows beyond ~150 lines, split it.
- One content file per entity (competition, edition, club, player…). Never one huge data file.
- Adding a competition or a section means adding files, not editing many existing ones. Nothing may assume a fixed number of halls or categories.
- Before creating a file, follow the pattern of similar existing ones. If none fits, propose one.

## Halls

- Each hall (competition or award) is one YAML file in `src/content/halls/`, validated by the Zod schema in `src/content.config.ts`. Adding a hall = adding one file. If the schema rejects it, fix the data, don't loosen the schema.
- URLs: `/{category}/{region?}/{slug}`. Region is the confederation only for continental national-team halls, the country for domestic ones, and absent for everything else (continental club competitions, worldwide halls, awards). A build check fails on duplicate hrefs.
- Club competition halls go to `/club/<competition>`: the confederation is a field, not a URL segment (domestic club halls keep their country, e.g. `/club/spain/la-liga`).
- Award halls go to `/awards/<award>` (e.g. `/awards/golden-shoe`, `/awards/ballon-dor`). Awards belong to their organisers, not to a confederation, so they have no `confederation` field; the schema rejects one.
- `publication: coming-soon | live` controls the badges and links. Publishing a hall page means flipping it to `live`, not editing components.
- Category indexes are generic: `src/pages/[category]/index.astro` builds one for every category with at least one `live` hall, and the navigation, footer and home mark a category "Coming soon" until it has one (derived, never hand-written). Halls are grouped by scope with `groupByScope` (`src/lib/halls/`): worldwide in one list, continental by confederation, domestic by country, from the same region data as their URLs. Section titles and fixed text live in `src/data/category-index.ts`.
- If a category needs a design of its own, create `src/pages/<segment>/index.astro`: a static route takes priority over the dynamic one. Don't add per-category branches to the generic page.
- `getHalls()` in `src/lib/halls/` is the only place that reads the collection. Components and pages use it, never `astro:content` directly.
- `grouping: decade | none` (default `decade`) sets how the page lists champions; use `none` for halls held every few years (the World Cup), which get one chronological grid.
- Years an edition was due but not held go in the hall's `notHeld` (`year` and `reason`, with sources in `sources`); they show as a dimmed "Not held" card. Never add an edition for them.

## Clubs, national teams & editions

- `clubs` is one collection shared by every competition: one file per club in `src/content/clubs/`, never duplicated per hall.
- `nationalTeams` is the same for national teams: one file per team in `src/content/national-teams/` with its `country` (a reference to `countries`) and `historicalNames` (`{ name, from, to }`, two sources in `sources`). A team is not a country: England is a team but not a state. One team per FIFA record (Germany includes West Germany); its name for an edition comes from `historicalNames` by year, never written by hand.
- Club halls' finalists are club ids, national-team halls' finalists are team ids. `getEditions(hall)` resolves them against the collection for the hall's category and fails on the wrong kind.
- Components receive a `Participant` (name and badge, `src/types/participant.ts`) and never know whether it is a club or a team. Don't build parallel components for national teams.
- Editions live in `src/content/editions/<hall>/<season>.yaml` and reference their hall and finalists by id. Seasons are "1955–56" when they span two years (file `1955-56.yaml`, final the next year) or "1960" within one (file `1960.yaml`, final that year).
- `decidedBy: final-round` marks an edition with no final, decided by a final group (the 1950 World Cup). Set it explicitly, never infer it from the score; runner-up, score and venue are then the deciding match's. They still count as editions in the key figures.
- `hosts` lists the host countries (references to `countries`). When every edition of a hall has them, the key figures add how many the hosts won.
- `score` is from the winner's side: one match "2–1 a.e.t." or "1–1 a.e.t. (4–3 pen.)"; two legs in order "1–0, 1–1"; a deciding match after a semicolon, "2–1, 2–3; playoff 3–0". `venue` is the city of a single-match final, of the decider, or of a leg played on neutral ground (flagged explicitly with `neutralVenue: true`, e.g. Madrid in 2018); the schema rejects it on any other two-legged final.
- Club ids must not clash across countries: disambiguate with the country (`nacional-uruguay`, `nacional-paraguay`).
- One getter per collection (`getHalls`, `getCountries`, `getClubs`, `getNationalTeams`, `getEditions`), each the only reader of its collection and the place for its integrity asserts (unique hrefs, known countries, known finalists and hosts, no edition in a not-held year).
- `ParticipantBadge`, `ChampionCard`, `ChampionGrid` and `MostTitles` are reusable for any hall whose champions are listed by year; don't build hall-specific copies.

## Conventions

- Types in `src/types/`. Data files contain only data. Transformations (grouping, sorting, counting) are pure helpers in `src/lib/`.
- Every exported data object `satisfies` a named type. No inline anonymous types.
- Content (copy, names, years) never lives in markup or is duplicated in copy; derive it from data.
- Design tokens and custom utilities live in the `@theme` block of `src/styles/global.css`. Never use raw hex values or ad-hoc sizes.
- Use path aliases (`@/…`), never relative imports across folders.
- Zero client JS unless a feature genuinely needs it.

## Rules

- **Never invent football data** (winners, records, stats, dates). If a fact isn't verified, leave it out.
- **What counts follows the governing body.** Editions, titles and start years follow the official records of the competition's governing body (UEFA, RFEF, The FA, FIGC, DFB, FFF/LFP…). Never fold predecessors or disputed editions into `since` or `formerNames`; a predecessor can become its own hall.
- **Names and history need two sources.** Former names, their dates and historical context need two independent reputable sources that agree (e.g. Wikipedia and RSSSF). List both in the hall's `sources`. If sources conflict, ask instead of choosing.
- **Club crests:** official crest SVGs live in `public/crests/{clubId}.svg` (added manually by the owner; never download or generate them). Missing crests fall back to `ParticipantBadge`'s initials shield. No trophy photos or player images.
- **Flags:** unlike crests, Claude may add national-team flags. They are public domain: copy the 4:3 SVGs of `flag-icons` (MIT, credited in the README) to `public/flags/{teamId}.svg`, only for teams that are shown. Use the flag the team plays under today (England is `gb-eng`, Germany the current tricolour). Missing flags fall back to the same initials shield.
- **Accessibility:** one `<h1>` per page, logical headings, visible focus states, AA contrast, no horizontal scroll at 360px, respect `prefers-reduced-motion`.
- **Git:** small Conventional Commits with scope, one concern per commit, every commit builds.
- **Keep this file current:** when a task introduces a new convention or changes one, update CLAUDE.md in the same branch.

## Gotchas

- TypeScript is pinned to `~6.0`: `@astrojs/check` and `typescript-eslint` don't support TS 7 yet. Don't bump it.
- `eslint-plugin-jsx-a11y` is intentionally absent: no ESLint 10 support yet.
- The content store is only cleared when the text of `content.config.ts` changes, not the schema files it imports, so dev keeps serving entries parsed with the old schema. After changing any schema (`content.config.ts` or a file it imports), stop every running dev server (they share `.astro/data-store.json`) and start it again with `pnpm dev:fresh` (`astro dev --force`). Before a local build, delete `node_modules/.astro` too.
