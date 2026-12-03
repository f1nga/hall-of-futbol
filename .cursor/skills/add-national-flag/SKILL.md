---
name: add-national-flag
description: >-
  Add a public-domain national-team flag SVG under public/flags for Hall of
  Fútbol. Use when a team or award nation lacks a flag, or the user mentions
  add flag, missing flag, or flag-icons.
---

# Add a national-team flag

Canonical policy: [AGENTS.md](../../../AGENTS.md) § Flags. Credits: [README.md](../../../README.md) § Credits.

## Workflow

```
Flag progress:
- [ ] 1. Confirm team id and that the team is shown
- [ ] 2. Skip if public/flags/{teamId}.svg exists
- [ ] 3. Source from flag-icons (preferred) or Commons PD
- [ ] 4. 4:3 viewBox 0 0 640 480; SVGO; never draw
- [ ] 5. Log Commons sources in AGENTS.md
```

### 1–2. Target

- Path: `public/flags/{teamId}.svg` matching `src/content/national-teams/{teamId}.yaml`.
- Only for teams that appear as champions or award nations.

### 3. Source

1. **flag-icons** (MIT, 4:3): copy SVG, rename to `{teamId}.svg`. Mapping notes: [references/sources.md](references/sources.md).
2. **Else Wikimedia Commons**: file page must say public domain. Adapt to viewBox `0 0 640 480` (field fills canvas; emblem keeps proportions — never crop/stretch). Run SVGO.
3. Never invent or hand-draw geometry.

### 4–5. Finish

- Today’s flag for living teams (Germany = current tricolour; England = `gb-eng`).
- Defunct team with unchanged flag → reuse (Czechoslovakia → `cz`).
- Each Commons-sourced flag: append a bullet under AGENTS.md § Flags (pattern: `soviet-union`, `yugoslavia`).
- Club crests are out of scope (`public/crests/` — owner only).
