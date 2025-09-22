import { RuleActionName } from '@/entities/rule';

const ACTION_NAMES_TITLES: Record<RuleActionName, string> = {
  [RuleActionName.HIDE]: 'Hide',
  [RuleActionName.ADD_FIELD]: 'Add field',
  [RuleActionName.FILTER_FIELDS]: 'Filter fields',
  [RuleActionName.FILTER_FIELDS_BY_VALUE]: 'Filter fields by value',
}

export function useActionNameOptions() {
  const actionNameOptions = Object.values(RuleActionName).map((value) => ({
    value,
    text: ACTION_NAMES_TITLES[value],
  }));

  return {
    actionNameOptions,
  };
}
