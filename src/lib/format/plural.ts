import { fillTemplate } from '@/lib/format/template';

/** Fills the singular or plural form of a `{count}` template, e.g. "1 hall", "7 halls". */
export function fillCount(forms: { one: string; other: string }, count: number): string {
  return fillTemplate(count === 1 ? forms.one : forms.other, { count });
}
