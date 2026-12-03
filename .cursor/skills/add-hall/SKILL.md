---
name: add-hall
description: >-
  Add or publish a Hall of Fútbol competition or award (YAML hall stub,
  facts, sources, publication live). Use when creating a new hall, flipping
  coming-soon to live, or the user mentions add hall, new competition, or
  publish a hall.
---

# Add a hall

Canonical policy: [AGENTS.md](../../../AGENTS.md). Human overview: [README.md](../../../README.md) § Adding a hall.

## Workflow

Copy and track:

```
Hall progress:
- [ ] 1. Pick nearest similar hall YAML
- [ ] 2. Create or complete src/content/halls/<id>.yaml
- [ ] 3. Verify URL fields (country vs confederation vs award)
- [ ] 4. Documented facts + two sources before live
- [ ] 5. Editions / entities only if publishing the page
- [ ] 6. pnpm format && pnpm check
```

### 1. Similar hall

Match category + scope (domestic club → `la-liga`; continental national-team → `asian-cup`; award → `ballon-dor`). See [references/examples.md](references/examples.md).

### 2. File

- Path: `src/content/halls/<id>.yaml` — id is the file name (editions folder and `hall:` field).
- Prefer `coming-soon` with structural fields only until facts are verified.
- Do not loosen [src/content/schemas/hall.ts](../../../src/content/schemas/hall.ts); fix the data.

### 3. URL / taxonomy

- Domestic: `country:` → countries collection; region in URL.
- Continental club / national-team: `confederation:` field only — never a URL segment.
- Awards: no `confederation`; `scope` still set.

### 4. Go `live`

Require since, firstEdition, firstAwardedYear, status, description, sources (governing body + cross-check). Former names need two agreeing sources. Ask if sources conflict.

### 5. Page content

A `live` hall needs editions under `src/content/editions/<id>/` (and shared clubs/teams/players as needed). For bulk seasons, use the `add-editions-era` skill. Missing national-team flags: `add-national-flag`. Club crests: report with `pnpm crests:missing <id>` — never download/generate.

### 6. Verify

`pnpm format` and `pnpm check`. Commit data separately from code; Conventional Commits with scope.
