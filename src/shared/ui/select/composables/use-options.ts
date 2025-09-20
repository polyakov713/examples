import { computed, type ModelRef, type Ref } from 'vue';

import type { SelectOption, SelectOptionValue, SelectOptionPrepared } from '../types';

interface Params {
  model: ModelRef<SelectOptionValue | SelectOptionValue[]>
  optionsRaw: Ref<SelectOption[]>
  multiple: Ref<boolean>
}

export function useOptions({ model, optionsRaw, multiple }: Params) {
  function checkIsSelected(itemId: SelectOptionValue) {
    if (!model.value) {
      return false;
    }

    if (multiple.value) {
      return (model.value as SelectOptionValue[]).includes(itemId);
    }

    return itemId === model.value;
  }

  const optionsPrepared = computed<SelectOptionPrepared[]>(() => [...optionsRaw.value].map((item) => ({
    ...item,
    isSelected: checkIsSelected(item.value),
  })));

  // We cannot just filter options by "isSelected", because we will lose value's order
  const selectedOptions = computed(() => {
    if (!model.value) {
      return [];
    }

    if (multiple.value && Array.isArray(model.value)) {
      return (model.value)
        .map((valueItem) => optionsPrepared.value.find((option) => option.value === valueItem))
        .filter(Boolean) as SelectOption[];
    }

    const singleSelectedOption = optionsPrepared.value.find((option) => option.isSelected);

    return singleSelectedOption ? [singleSelectedOption] : [];
  });

  return {
    optionsPrepared,
    noData: !optionsPrepared.value || !optionsPrepared.value.length,
    selectedOptions,
  };
}
