import { ref, type Ref } from 'vue';
import { onClickOutside } from '@vueuse/core';

export function usePopupActivity(target: Readonly<Ref<HTMLElement | null>>) {
  const isActive = ref(false);
  
  function toggleState() {
    isActive.value = !isActive.value;
  }
  
  onClickOutside(target, () => {
    isActive.value = false;
  });

  return {
    isActive,
    toggleState,
  };
}
