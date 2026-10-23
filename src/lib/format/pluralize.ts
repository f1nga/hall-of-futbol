import type { PluralForms } from '@/types/category';

export function pluralize(count: number, forms: PluralForms): string {
  return count === 1 ? forms.one : forms.other;
}
