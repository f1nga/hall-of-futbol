/**
 * Fills `{placeholders}` in a copy template, e.g.
 * `fillTemplate('Since {year}', { year: 1930 })` → "Since 1930".
 * Throws on a placeholder without a value so broken copy fails the build.
 */
export function fillTemplate(template: string, values: Readonly<Record<string, string | number>>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key];
    if (value === undefined) throw new Error(`Missing value for {${key}} in "${template}"`);
    return String(value);
  });
}
