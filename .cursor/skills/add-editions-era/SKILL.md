---
name: add-editions-era
description: >-
  Add a batch of Hall of Fútbol edition YAML files for one hall and era
  (seasons, winners, scores). Use when filling editions, publishing a hall’s
  history, or the user mentions an era, decade, seasons batch, or add editions.
---

# Add editions (by era)

Canonical policy: [AGENTS.md](../../../AGENTS.md). One file per edition; never invent results.

## Scope

One hall + one bounded era per run (e.g. La Liga 1929–1950, Asian Cup 1956–1980). Do not dump an entire competition in one chat unless the set is small.

## Workflow

```
Editions progress:
- [ ] 1. Confirm hall id and edition kind (match vs award)
- [ ] 2. List seasons in the era; skip notHeld years
- [ ] 3. Resolve participant ids (create missing entity YAML)
- [ ] 4. Write one YAML per season from a same-hall template
- [ ] 5. pnpm format && pnpm check
- [ ] 6. Flags / crests follow-up
```

### 1. Hall + kind

- Folder: `src/content/editions/<hall-id>/`.
- Club / national-team → match edition (`winner`, `runnerUp`, …).
- Award → `winners[]` (`player`, `club`, `nation`, plus goals/points if required).

### 2. Seasons

- File `1955-56.yaml` ↔ season `1955–56`, `year` = final year.
- File `2010.yaml` ↔ season `'2010'`, `year: 2010`.
- Hall `notHeld` years: no edition file.
- `decidedBy: final-round` | `round-robin` only when verified; never infer from score alone.

### 3. Participants

- Reuse existing clubs / national-teams / players / countries.
- New ids: follow entity rules; club ids disambiguated by country.
- Templates: [references/templates.md](references/templates.md).

### 4. Write files

Copy the nearest edition in the same hall. Verify every fact against governing body / RSSSF / Wikipedia (two sources when names/history matter).

### 5. Verify

`pnpm format` and `pnpm check`. Split commits by era if dozens of files.

### 6. Badges

- National teams / award nations: `add-national-flag` if `public/flags/{id}.svg` missing.
- Clubs: `pnpm crests:missing <hall-id>` — owner adds crests manually.
