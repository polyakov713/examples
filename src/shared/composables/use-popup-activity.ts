import { ref, type Ref } from 'vue';
import { onClickOutside } from '@vueuse/core';

export function usePopupActivity(target: Readonly<Ref<HTMLElement | null>>) {
  console.log('usePopupActivity', target);
  const isActive = ref(false);
  
  function toggleState() {
    isActive.value = !isActive.value;
  }
  
  onClickOutside(target, () => {
    console.log('click outside');
    isActive.value = false;
  });

  return {
    isActive,
    toggleState,
  };
}
