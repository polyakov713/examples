import {
  watch,
  type Ref,
  type ModelRef,
} from 'vue';

import type { SelectOptionValue } from '../types';

export function useMultiple(model: ModelRef<SelectOptionValue | SelectOptionValue[]>, multiple: Ref<boolean>) {
  // Update model value after change multiple property
  watch(
    () => multiple,
    (newMultiple) => {
      if (newMultiple) {
        if (!Array.isArray(model.value)) {
          model.value = Boolean(model.value) ? [model.value] : [];
        }
      } else {
        model.value = Array.isArray(model.value) ? model.value[0] || null : model.value;
      }
    }
  );

  function addItem(newValue: SelectOptionValue) {
    const modelSet = new Set(model.value as SelectOptionValue[]);

    if (modelSet.has(newValue)) {
      modelSet.delete(newValue);
    } else {
      modelSet.add(newValue);
    }
    model.value = Array.from(modelSet);
  }

  function deleteItems(deletedValues: SelectOptionValue | SelectOptionValue[]) {
    const modelSet = new Set(model.value as SelectOptionValue[]);

    if (Array.isArray(deletedValues)) {
      deletedValues.forEach((value) => {
        modelSet.delete(value);
      });
    } else {
      modelSet.delete(deletedValues);
    }

    model.value = Array.from(modelSet);
  }

  return {
    addItem,
    deleteItems,
  };
}
