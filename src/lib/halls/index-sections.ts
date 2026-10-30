import { groupByScope } from '@/lib/halls/scope-groups';
import { groupByTier } from '@/lib/halls/tier-groups';
import type { CategoryRegionInputs, IndexSectionData } from '@/types/category';
import type { CategoryIndexCopy, IndexGrouping } from '@/types/content';
import type { Hall } from '@/types/hall';

type SectionCopy = Pick<CategoryIndexCopy, 'scopeOrder' | 'scopeTitles'>;

/**
 * The sections of one category's index, in display order, as its grouping
 * says: one per scope (then a flat closing section for the `other` tier,
 * when the grouping has a title for it), or one per tier.
 */
export function indexSections(
  halls: readonly Hall[],
  grouping: IndexGrouping,
  copy: SectionCopy,
  inputs: CategoryRegionInputs,
): IndexSectionData[] {
  if (grouping.by === 'tier')
    return groupByTier(halls).map((group) => ({
      kind: 'tier',
      id: group.tier,
      title: grouping.titles[group.tier],
      count: group.count,
      group,
    }));

  const { otherTitle } = grouping;
  const scopes = groupByScope(
    otherTitle === undefined ? halls : halls.filter((hall) => hall.tier === 'major'),
    copy.scopeOrder,
    inputs,
    grouping.flatScopes,
  ).map((group): IndexSectionData => ({
    kind: 'scope',
    id: group.scope,
    title: copy.scopeTitles[group.scope],
    count: group.count,
    group,
  }));
  const others =
    otherTitle === undefined
      ? []
      : groupByTier(halls, ['other']).map((group): IndexSectionData => ({
          kind: 'tier',
          id: group.tier,
          title: otherTitle,
          count: group.count,
          group,
        }));
  return [...scopes, ...others];
}

/**
 * Whether a hall's ticket tags its confederation: when the index lists it in
 * a flat list that no longer says where it belongs. Worldwide halls don't
 * need one.
 */
export function showsConfederationTag(hall: Hall, grouping: IndexGrouping): boolean {
  if (grouping.by !== 'scope' || !hall.confederation || hall.scope === 'worldwide') return false;
  const inOtherList = grouping.otherTitle !== undefined && hall.tier === 'other';
  return inOtherList || grouping.flatScopes.includes(hall.scope);
}
