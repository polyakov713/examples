import { computed, type Ref } from 'vue';

import { ConditionOperator } from '@/entities/condition';
import { CONDITION_SUBJECTS } from '@/entities/condition-subject';

const CONDITION_OPERATOR_TITLES: Record<ConditionOperator, string> = {
  [ConditionOperator.Equals]: 'Equals',
  [ConditionOperator.NotEquals]: 'Not equals',
  [ConditionOperator.GreaterThan]: 'Greater than',
  [ConditionOperator.GreaterThanOrEquals]: 'Greater than or equals',
  [ConditionOperator.LessThan]: 'Less than',
  [ConditionOperator.LessThanOrEquals]: 'Less than or equals',
  [ConditionOperator.Like]: 'Like',
  [ConditionOperator.IsNull]: 'Is null',
  [ConditionOperator.IsNotNull]: 'Is not null',
  [ConditionOperator.In]: 'In',
  [ConditionOperator.NotIn]: 'Not in',
};

export function useOperatorOptions(subjectId: Ref<string | undefined | null>) {
  const subject = computed(() => CONDITION_SUBJECTS.find((item) => item.value === subjectId.value));

  const operatorOptionsAll = computed(() => Object.values(ConditionOperator).map((value) => ({
    value,
    text: CONDITION_OPERATOR_TITLES[value],
  })));

  const operatorOptions = computed(() => operatorOptionsAll.value.filter((item) => {
    if (!subject.value) {
      return false;
    }

    return subject.value.operators.includes(item.value);
  }));

  return {
    operatorOptions,
  };
}
