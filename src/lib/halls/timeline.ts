import { fillTemplate } from '@/lib/format/template';
import { byFirstAwarded } from '@/lib/halls/collections';
import { shortNameAt } from '@/lib/halls/normalise';
import type { TimelineCopy } from '@/types/content';
import type { DocumentedHall } from '@/types/hall';
import type { TimelineEntry, TimelineGroup } from '@/types/timeline';

/** One group per `firstAwardedYear`, oldest first. */
export function timelineGroups(
  halls: readonly DocumentedHall[],
  copy: TimelineCopy,
): TimelineGroup[] {
  const groups: TimelineGroup[] = [];
  for (const hall of byFirstAwarded(halls)) {
    const year = hall.firstAwardedYear;
    const entry: TimelineEntry = {
      hall,
      title: fillTemplate(copy.milestoneTitle, { name: shortNameAt(hall, year) }),
      note: hall.firstAwardedNote ?? hall.description,
    };
    const last = groups.at(-1);
    if (last?.year === year) last.entries.push(entry);
    else groups.push({ year, entries: [entry] });
  }
  return groups;
}
