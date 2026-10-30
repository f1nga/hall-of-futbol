import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Champions whose badge file is missing. Club halls use `public/crests`,
 * national-team halls use `public/flags`, and an award winner's badge is the
 * nation's flag. Reads the content files; nothing is listed by hand.
 *
 *   pnpm crests:missing [hall]
 */

const root = process.cwd();
const content = join(root, 'src', 'content');

const badgeDir = {
  club: 'crests',
  'national-team': 'flags',
  'individual-award': 'flags',
} as const;

type Category = keyof typeof badgeDir;

function isCategory(value: string): value is Category {
  return Object.hasOwn(badgeDir, value);
}

/** A top-level `key: value`, ignoring quotes. */
function scalar(text: string, key: string): string | undefined {
  const line = text.split(/\r?\n/).find((entry) => entry.startsWith(`${key}:`));
  const value = line
    ?.slice(key.length + 1)
    .trim()
    .replace(/^['"]|['"]$/g, '');
  return value === undefined || value === '' ? undefined : value;
}

/** Every `key: value` in the file, including indented ones. */
function values(text: string, key: string): string[] {
  return text.split(/\r?\n/).flatMap((line) => {
    const trimmed = line.trim();
    const prefix = `${key}:`;
    if (!trimmed.startsWith(prefix)) return [];
    const value = trimmed
      .slice(prefix.length)
      .trim()
      .replace(/^['"]|['"]$/g, '');
    return value === '' ? [] : [value];
  });
}

function championIds(category: Category, text: string): string[] {
  if (category === 'individual-award') return values(text, 'nation');
  return values(text, 'winner');
}

function report(hallId: string): void {
  const hallPath = join(content, 'halls', `${hallId}.yaml`);
  if (!existsSync(hallPath)) {
    console.error(`Unknown hall "${hallId}"`);
    process.exitCode = 1;
    return;
  }

  const category = scalar(readFileSync(hallPath, 'utf8'), 'category');
  if (category === undefined || !isCategory(category)) {
    console.error(`"${hallId}" has no badge directory`);
    process.exitCode = 1;
    return;
  }

  const editionsDir = join(content, 'editions', hallId);
  const files = existsSync(editionsDir)
    ? readdirSync(editionsDir).filter((name) => name.endsWith('.yaml'))
    : [];

  const years = new Map<string, number[]>();
  for (const file of files) {
    const text = readFileSync(join(editionsDir, file), 'utf8');
    const year = Number(scalar(text, 'year'));
    for (const id of championIds(category, text)) {
      const won = years.get(id) ?? [];
      if (Number.isInteger(year)) won.push(year);
      years.set(id, won);
    }
  }

  const dir = badgeDir[category];
  const missing = [...years.keys()]
    .filter((id) => !existsSync(join(root, 'public', dir, `${id}.svg`)))
    .sort((a, b) => a.localeCompare(b));

  console.log(`${hallId}: ${years.size} champions, public/${dir}`);
  if (missing.length === 0) {
    console.log('no missing files');
    return;
  }
  console.log('missing:');
  for (const id of missing) {
    const won = years.get(id) ?? [];
    console.log(`  ${id}  ${won.sort((a, b) => a - b).join(', ')}`);
  }
}

const requested = process.argv[2];
const halls =
  requested !== undefined
    ? [requested]
    : readdirSync(join(content, 'editions'), { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b));

for (const hall of halls) report(hall);
