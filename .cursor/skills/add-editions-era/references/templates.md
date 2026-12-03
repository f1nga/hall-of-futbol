# Edition templates (copy shape, not facts)

## Match final

`src/content/editions/world-cup/2010.yaml`

```yaml
hall: world-cup
season: '2010'
year: 2010
winner: spain
runnerUp: netherlands
score: 1–0 a.e.t.
venue: Johannesburg
hosts: [south-africa]
```

## Round-robin (no score/venue)

`src/content/editions/asian-cup/1956.yaml`

```yaml
hall: asian-cup
season: '1956'
year: 1956
decidedBy: round-robin
winner: south-korea
runnerUp: israel
hosts: [hong-kong]
```

## Two-year club season

`src/content/editions/champions-league/2024-25.yaml`

```yaml
hall: champions-league
season: 2024–25
year: 2025
winner: paris-saint-germain
runnerUp: inter-milan
score: 5–0
venue: Munich
```

## Award

`src/content/editions/ballon-dor/2024.yaml`

```yaml
hall: ballon-dor
season: '2024'
year: 2024
winners:
  - player: rodri
    club: manchester-city
    nation: spain
```

Schemas: `src/content/schemas/match-edition.ts`, `award-edition.ts`.
