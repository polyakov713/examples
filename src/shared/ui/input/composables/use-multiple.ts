import {
  computed,
  watch,
  toValue,
  type MaybeRefOrGetter,
  type ModelRef,
} from 'vue';

export function useMultiple(model: ModelRef<string | string[]>, multiple: MaybeRefOrGetter<boolean>) {
  const isMultiple = computed(() => toValue(multiple) ?? false);

  // Update model value after change multiple property
  watch(
    isMultiple,
    (newMultiple) => {
      if (newMultiple) {
        if (!Array.isArray(model.value)) {
          model.value = Boolean(model.value) ? [model.value] : [];
        }
      } else {
        model.value = Array.isArray(model.value) ? model.value[0] || '' : model.value;
      }
    }
  );

  function addItem(value: string) {
    const currentValues = Array.isArray(model.value) ? model.value : [];
    
    model.value = [...currentValues, value];
  }

  function deleteItem(value: string) {
    if (Array.isArray(model.value)) {
      model.value = model.value.filter((item) => item !== value);
    }
  }

  return {
    addItem,
    deleteItem,
  }
}
