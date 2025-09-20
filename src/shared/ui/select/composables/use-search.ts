import { ref, computed, watch, type Ref } from 'vue';
import { debounce } from 'lodash-es';

import { type SelectOptionPrepared } from '../types';
import type { Emits } from '../BaseSelect.vue';

export function useSearch(options: Ref<SelectOptionPrepared[]>, emit: Emits) {
  const searchValue = ref('');
  const searchValueDebounced = ref('');

  const optionsFiltered = computed(() => {
    const searchValuePrepared = searchValueDebounced.value.toLowerCase().trim();

    if (!searchValuePrepared) {
      return [...options.value];
    }

    return [...options.value].filter((option) => {
      return option.text.toLowerCase().includes(searchValuePrepared);
    });
  });

  function onChangeSearchValue(value: string) {
    searchValueDebounced.value = value;
    emit('search', value);
  }

  watch(searchValue, debounce(onChangeSearchValue, 200));

  return {
    searchValue,
    optionsFiltered,
  }
}
