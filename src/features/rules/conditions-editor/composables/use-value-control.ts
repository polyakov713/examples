import { computed, type Ref } from 'vue';

import { ConditionOperator, ConditionValueControl } from '@/entities/condition';
import { CONDITION_SUBJECTS } from '@/entities/condition-subject';

export function useValueControl(subjectId: Ref<string | undefined | null>, operator: Ref<ConditionOperator | undefined | null>) {
  const subject = computed(() => CONDITION_SUBJECTS.find((item) => item.value === subjectId.value));

  const valueControl = computed<ConditionValueControl | null>(() => {
    if ([ConditionOperator.IsNull, ConditionOperator.IsNotNull].includes(operator.value as ConditionOperator)) {
      return null;
    }

    return subject.value ? subject.value.getValueControl() : null
  });

  const valueControlProps = computed(() => {
    return subject.value?.getValueControlProps ? subject.value?.getValueControlProps(operator.value) : {}
  });

  const isValueControlDisabled = computed(() => !subjectId.value || !operator.value);

  return {
    valueControl,
    valueControlProps,
    isValueControlDisabled,
  };
}
