import { ref, computed, watch, type ModelRef } from 'vue';

export function useModelJsonView(model: ModelRef<any>) {
  // We need such manipulations because JsonEditorVue can return string or object depends on user actions
  const jsonString = ref(JSON.stringify({}));
  const jsonObject = computed({
    get: () => JSON.parse(jsonString.value),
    set: (newValue) => {
      const newValueObj = typeof newValue === 'string' ? JSON.parse(newValue) : newValue;
      const newValueUnformatted = JSON.stringify(newValueObj);
      jsonString.value = newValueUnformatted;
    },
  });

  watch(jsonString, (newValue) => {
    if (newValue !== JSON.stringify(model.value)) {
      model.value = JSON.parse(newValue);
    }
  });

  watch(() => model.value, (newValue) => {
    jsonString.value = JSON.stringify(newValue);
  }, { deep: true, immediate: true });

  return {
    jsonObject,
  };
}
