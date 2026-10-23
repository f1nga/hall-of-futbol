import { pluralize } from '@/lib/format/pluralize';
import { fillTemplate } from '@/lib/format/template';
import { byFirstAwarded, countByCategory, orderedCategories } from '@/lib/halls/collections';
import { shortNameAt } from '@/lib/halls/normalise';
import type { CategoryMap } from '@/types/category';
import type { KeyNumber, KeyNumbersCopy } from '@/types/content';
import type { Hall } from '@/types/hall';

/**
 * The key-numbers strip, derived entirely from the halls:
 * the oldest honour overall, the total with a per-category breakdown, then
 * the oldest honour of every other non-empty category.
 */
export function buildKeyNumbers(
  halls: readonly Hall[],
  categories: CategoryMap,
  copy: KeyNumbersCopy,
): KeyNumber[] {
  const [oldest] = byFirstAwarded(halls);
  if (!oldest) return [];

  const order = orderedCategories(categories);
  const counts = countByCategory(halls);
  const breakdown = order
    .filter((category) => counts[category] > 0)
    .map((category) => {
      const count = counts[category];
      return `${count} ${pluralize(count, categories[category].countNoun)}`;
    })
    .join(' · ');

  const firstOf = (hall: Hall) => shortNameAt(hall, hall.firstAwardedYear);

  const perCategory = order
    .filter((category) => category !== oldest.category)
    .flatMap((category) => {
      const [first] = byFirstAwarded(halls.filter((h) => h.category === category));
      if (!first) return [];
      return [
        {
          value: String(first.firstAwardedYear),
          label: fillTemplate(copy.oldestInCategory.label, { name: firstOf(first) }),
          detail: fillTemplate(copy.oldestInCategory.detail, {
            category: categories[category].singular.toLowerCase(),
          }),
        },
      ];
    });

  return [
    {
      value: fillTemplate(copy.oldest.value, { year: oldest.firstAwardedYear }),
      label: fillTemplate(copy.oldest.label, { name: firstOf(oldest) }),
      detail: copy.oldest.detail,
    },
    { value: String(halls.length), label: copy.total.label, detail: breakdown },
    ...perCategory,
  ];
}
