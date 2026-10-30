import type { DocumentedHall } from '@/types/hall';

export interface TimelineEntry {
  hall: DocumentedHall;
  title: string;
  note: string;
}

/** Halls first contested or awarded in the same year. */
export interface TimelineGroup {
  year: number;
  entries: TimelineEntry[];
}
