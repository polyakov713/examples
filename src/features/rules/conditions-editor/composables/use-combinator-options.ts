import { GroupCombinator } from '@/entities/rule';

const COMBINATOR_TITLES: Record<GroupCombinator, string> = {
  [GroupCombinator.AND]: 'And',
  [GroupCombinator.OR]: 'Or',
}

export function useCombinatorOptions() {
  const combinatorOptions = Object.values(GroupCombinator).map((value) => ({
    value,
    text: COMBINATOR_TITLES[value],
  }));

  return {
    combinatorOptions,
  };
}
