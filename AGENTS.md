## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

# Hall of Fútbol

Hall of Fútbol: a static Astro site, a reference archive of football honours (club competitions, national-team competitions and individual awards). No backend, no database, no UI framework. Site language: English. The archive will grow to dozens of competitions, so everything is built to scale.

## Cursor agent tooling

Policy stays in this file. File-scoped reminders live in `.cursor/rules/`; multi-step content playbooks in `.cursor/skills/` (`add-hall`, `add-editions-era`, `add-national-flag`). Do not duplicate this document into always-on rules.

## Commands

pnpm (pinned via `packageManager`), Node 24 LTS (`.nvmrc`).

    pnpm dev            # dev server :4321 (agents: prefer `pnpm astro dev --background`, see Development above)
    pnpm build
    pnpm check          # astro check
    pnpm lint           # eslint, --max-warnings 0
    pnpm format         # prettier --write (also sorts Tailwind classes)
    pnpm format:check
    pnpm crests:missing <hall>   # champions of a hall that lack a crest or flag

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
- URLs: `/{category}/{region?}/{slug}`. Region is the country for domestic halls and absent for everything else, in every category (continental club and national-team competitions, worldwide halls, awards): the confederation is a field of the hall, never a URL segment (`regionSegment` in `src/lib/halls/href.ts`). Slugs must be unique within a category (a hall's entry id is its file name, not its slug); the build fails on duplicate hrefs, naming both halls and the slug.
- Club competition halls go to `/club/<competition>`: the confederation is a field, not a URL segment (domestic club halls keep their country, e.g. `/club/spain/la-liga`).
- National-team halls go to `/national-teams/<competition>` (e.g. `/national-teams/world-cup`, `/national-teams/euro`), continental ones included.
- Award halls go to `/awards/<award>` (e.g. `/awards/golden-shoe`, `/awards/ballon-dor`). Awards belong to their organisers, not to a confederation, so they have no `confederation` field; the schema rejects one. Their `scope` (worldwide or continental) still says what they cover, and the awards index shows it under each hall's name.
- `publication: coming-soon | live` controls the badges and links. Publishing a hall page means flipping it to `live`, not editing components. Only `live` halls get a page (`liveHalls`, used by `getStaticPaths`) and count for a category to appear in the navigation. A `coming-soon` hall is listed in its category index as a card with its name and a "Coming soon" badge: no link, hover or figures. The historical facts (`HALL_FACT_KEYS`: `since`, `firstEdition`, `firstAwardedYear`, `status`, `description`, `sources`) are optional until a hall is `live`, when the schema requires them; so a hall that is only a structure holds just its structural fields: name, shortName, category, scope, confederation or country, type, gender, publication, featured and order (tier defaults to `major`). Code that needs the facts takes a `DocumentedHall` (`isDocumented`, `liveHalls`, `featuredHalls`), never the optional ones; featured halls must be documented.
- Category indexes are generic: `src/pages/[category]/index.astro` builds one for every category with at least one `live` hall, and the navigation, footer and home mark a category "Coming soon" until it has one (derived, never hand-written). The sections come from `indexSections` (`src/lib/halls/`), driven by the category's `grouping` in `src/data/category-index.ts`; the page never branches on the category. `by: 'scope'` makes one section per scope with `groupByScope`: worldwide in one list, continental by confederation, domestic by country, from the same region data as their URLs; `flatScopes` lists the scopes that are one flat list instead (national teams: continental, since there is one hall per confederation, so each card tags its confederation instead). `otherTitle` adds a closing flat section ("Other trophies") with the category's `tier: other` halls; without it they stay in their scope. The national-team index uses both; the club index uses neither (Continental by confederation, Domestic by country, with every club hall in its scope whatever its tier). `by: 'tier'` (awards) makes one section per tier with `groupByTier` ("Major awards", "Other awards") and each hall shows its scope under its name instead of its type. Empty groups are not shown. Section titles and fixed text live in the copy.
- `tier: major | other` (default `major`) is the editorial importance of a hall among those of its category, common to all of them (Europa League, Nations Leagues and the lesser awards are `other`). It is a judgement, not derived from data, so changing it is an editorial decision. The awards index groups by it, and a category with an `otherTitle` (national teams) lists its `other` halls in a closing "Other trophies" section; the club index doesn't read it.
- If a category needs a design of its own, create `src/pages/<segment>/index.astro`: a static route takes priority over the dynamic one. Don't add per-category branches to the generic page.
- `getHalls()` in `src/lib/halls/` is the only place that reads the collection. Components and pages use it, never `astro:content` directly.
- `grouping: decade | none` (default `decade`) sets how the page lists champions; use `none` for halls held every few years (the World Cup), which get one chronological grid.
- Years an edition was due but not held go in the hall's `notHeld` (`year` and `reason`, with sources in `sources`); they show as a dimmed "Not held" card ("Not awarded" in award halls, under the season). Never add an edition for them.
- `notHeld` is only for a year that belonged to a regular cycle. A competition with no regular calendar (Finalissima) or one that has ended (Confederations Cup 2021) gets no entry: the facts go in `description`, `status` and `endYear`. When a hall changes name, `until` is the year before the first year with the new name (Euro: `until: 1967`, the divider shows before 1968).
- A name that came back is a former name equal to the current one: the Ballon d'Or lists `Ballon d’Or` until 2009 and `FIFA Ballon d’Or` until 2015, so both changes get a divider.
- Hall page wording depends on the edition kind (`editionKind`): finals say "Champions", "Most titles", "Not held"; awards say "Winners", "Most wins", "Not awarded". It lives in `hallPageCopy.wording`, never in components.

## Clubs, national teams & editions

- `clubs` is one collection shared by every competition: one file per club in `src/content/clubs/`, never duplicated per hall. Its `country` is a reference to `countries`: the association it plays in today, not the state it played in then (Red Star Belgrade is `serbia`, Dynamo Kyiv `ukraine`). Scotland, England, Wales and Northern Ireland are separate countries; AS Monaco is `france`, whose federation and league it plays in.
- `nationalTeams` is the same for national teams: one file per team in `src/content/national-teams/` with its `country` (a reference to `countries`) and `historicalNames` (`{ name, from, to }`, two sources in `sources`). A team is not a country: England is a team but not a state. One team per FIFA record (Germany includes West Germany, not East Germany); its name for an edition comes from `historicalNames` by year, never written by hand. Historical states (Czechoslovakia, East Germany, Soviet Union, Yugoslavia) are teams and countries of their own. Great Britain is its own team for the Olympic side the FA entered (not `england`). Men's Olympic editions since 1992 use the same team id as the nation (`spain`, `nigeria`, …) even though squads are U-23. Teams are named as their English Wikipedia article (Czech Republic, Turkey).
- Club halls' finalists are club ids, national-team halls' finalists are team ids. `getEditions(hall)` resolves them against the collection for the hall's category and fails on the wrong kind.
- Components receive a `Participant` (name and badge, `src/types/participant.ts`) and never know whether it is a club, a team or a player. Don't build parallel components for national teams or players.
- Editions live in `src/content/editions/<hall>/<season>.yaml` and reference their hall and finalists by id. Seasons are "1955–56" when they span two years (file `1955-56.yaml`, final the next year) or "1960" within one (file `1960.yaml`, final that year).
- Owner decision, an exception to "what counts follows the governing body": the Gold Cup hall also carries the CONCACAF Championship editions (1963–1989), its direct predecessor, as former name "CONCACAF Championship" until 1990. CONCACAF itself counts the Gold Cup from 1991, so these editions are not part of its records. They are all `round-robin` (1973–1989 were World Cup qualifying groups whose winner took the trophy), and 1985 and 1989 have no host.
- Two editions in the same year (Copa América 1959, Argentina and Ecuador) are two files named `<year>-<host>.yaml` (`1959-argentina.yaml`, `1959-ecuador.yaml`), both with season `'1959'`. Sorting is by year only, so the file names are what keep them in chronological order: pick host names that sort the same way.
- A table tie settled by a playoff match (Copa América 1919, 1922, 1937, 1949, 1953) is a normal `final` edition: the playoff is the final (RSSSF labels it so), with its score and venue. Don't use `final-round` or `round-robin` for it.
- `decidedBy: final-round` marks an edition with no final, decided by a final group (the 1950 World Cup). Set it explicitly, never infer it from the score; runner-up, score and venue are then the deciding match's. They still count as editions in the key figures.
- `decidedBy: round-robin` marks an edition whose title went to the top of a final league table with no decider (the early AFC Asian Cup). Omit `score` and `venue`; `runnerUp` is second place. They count like any other edition; champion cards show only the runner-up on hover, with no result line.
- `hosts` lists the host countries (references to `countries`). When every edition of a hall has them, the key figures add how many the hosts won.
- `score` is from the winner's side: one match "2–1 a.e.t." or "1–1 a.e.t. (4–3 pen.)"; two legs in order "1–0, 1–1"; a deciding match after a semicolon, "2–1, 2–3; playoff 3–0". `venue` is the city of a single-match final, of the decider, or of a leg played on neutral ground (flagged explicitly with `neutralVenue: true`, e.g. Madrid in 2018); the schema rejects it on any other two-legged final.
- Club ids must not clash across countries: disambiguate with the country (`nacional-uruguay`, `nacional-paraguay`).
- One getter per collection (`getHalls`, `getCountries`, `getClubs`, `getNationalTeams`, `getPlayers`, `getEditions`), each the only reader of its collection and the place for its integrity asserts (unique hrefs, known countries, known finalists, winners and hosts, no edition in a not-held year, player ids that match their names, award figures).
- `ParticipantBadge`, `ChampionCard`, `AwardCard`, `ChampionGrid` and `MostTitles` are reusable for any hall whose champions or winners are listed by year; don't build hall-specific copies.

## Players & award editions

- `players` is one collection shared by every award: one file per player in `src/content/players/`, with only `name`, the common name of their English Wikipedia article with diacritics and without its disambiguation ("Ronaldo", "Rodri"). Never a nationality or a club: they change over a career and belong to each edition.
- The id is the ASCII slug of the name; when two players would clash, add a suffix (`ronaldo-nazario` / `cristiano-ronaldo`, `luis-suarez-miramontes` / `luis-suarez`). `getPlayers` fails on any other id.
- Award editions use the same path (`src/content/editions/<hall>/<season>.yaml`: "1956" by year for the Ballon d'Or, "1967–68" by season for the Golden Shoe) but have no final: `winners` is a list with at least one entry, each with `player`, `club` (the club at the time of the award) and `nation`. `getEditions` requires winners in award halls and finals elsewhere; players, clubs and nations resolve against their collections.
- `nation` is the national team the sources give for that edition, not the country of birth (Di Stéfano for Spain, Sívori for Italy). Its name comes from `historicalNames` by year (West Germany). A player's badge is that nation's flag.
- A shared award (Golden Shoe 1989–90, 2004–05, 2013–14) is one edition listing every winner, shown in one card; its winners have the same figures.
- Goalscoring awards (`focus: goalscoring`) give `goals` for every winner, and `points` from the season the weighting started (Golden Shoe: 1996–97) in every later edition. Before points the most goals won; after, the most points. Other awards give neither.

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
- **Flags:** unlike crests, Claude may add national-team flags. They are public domain: copy the 4:3 SVGs of `flag-icons` (MIT, credited in the README) to `public/flags/{teamId}.svg`, only for teams that are shown. Use the flag the team plays under today (England is `gb-eng`, Germany the current tricolour). A defunct team whose flag lives on unchanged takes it (Czechoslovakia uses `cz`). A flag that `flag-icons` lacks comes from Wikimedia Commons, only if its file page says public domain, adapted to 4:3 (viewBox `0 0 640 480`: the field fills the canvas, the emblem keeps its proportions, never cut or stretched) and run through SVGO; never draw one. Note the source of each one here:
  - `soviet-union.svg`: Commons "Flag of the Soviet Union.svg" (not copyrightable: state symbol, art. 1259 of the Russian Civil Code).
  - `yugoslavia.svg`: Commons "Flag of Yugoslavia (1946-1992).svg", the file known as "Flag of SFR Yugoslavia" (public domain, simple geometry). It is the flag of the SFR Yugoslavia (1946–1992); a winner from the FR Yugoslavia (1992–2003) needs a different flag.
  - `east-germany.svg`: pending (GDR flag; not in `flag-icons`).
- **Accessibility:** one `<h1>` per page, logical headings, visible focus states, AA contrast, no horizontal scroll at 360px, respect `prefers-reduced-motion`.
- **Git:** small Conventional Commits with scope, one concern per commit, every commit builds. Keep code and data apart, and split large data (dozens of files) into several commits, e.g. by era.
- **Keep this file current:** when a task introduces a new convention or changes one, update AGENTS.md in the same branch.

## Gotchas

- TypeScript is pinned to `~6.0`: `@astrojs/check` and `typescript-eslint` don't support TS 7 yet. Don't bump it.
- `eslint-plugin-jsx-a11y` is intentionally absent: no ESLint 10 support yet.
- The content store is only cleared when the text of `content.config.ts` changes, not the schema files it imports, so dev keeps serving entries parsed with the old schema. After changing any schema (`content.config.ts` or a file it imports), stop every running dev server (they share `.astro/data-store.json`) and start it again with `pnpm dev:fresh` (`astro dev --force`). Before a local build, delete `node_modules/.astro` too.
