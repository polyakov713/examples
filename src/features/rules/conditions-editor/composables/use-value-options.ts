import { computed, type Ref } from 'vue';
import { storeToRefs } from 'pinia';

import { useDictionaryStore } from '@/features/dictionary';
import { CONDITION_SUBJECTS, ConditionSubjectCode } from '@/entities/condition-subject';

export function useValueOptions(subjectId: Ref<string | undefined | null>) {
  const subject = computed(() => CONDITION_SUBJECTS.find((item) => item.value === subjectId.value));

  const dictionaryStore = useDictionaryStore();
  const { countries, currencies } = storeToRefs(dictionaryStore);

  const countryOptions = computed(() => countries.value.map(({ key, value }) => ({
    value: key,
    text: value,
  })));

  const currencyOptions = computed(() => currencies.value.map(({ key }) => ({
    value: key,
    text: key,
  })));

  const valueOptions = computed(() => {
    switch (subject.value?.code) {
      case ConditionSubjectCode.COUNTRY:
        return countryOptions.value;
      case ConditionSubjectCode.CURRENCY:
        return currencyOptions.value;
      default:
        return [];
    }
  });

  return {
    valueOptions,
  };
}
