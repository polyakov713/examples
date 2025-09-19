<script setup lang="ts">
import { computed, defineAsyncComponent, type DefineComponent } from 'vue';

type IconModule = { default: DefineComponent<any, any, any, any> };

interface Props {
  name: string
}
const props = defineProps<Props>();

const icons = import.meta.glob<IconModule>('/src/assets/icons/Icon*.vue');

const iconComponent = computed(() => {
  const path = `/src/assets/icons/Icon${props.name}.vue`;
  const loader = icons[path];
  if (!loader) {
    console.warn(`[SvgIcon] Unknown icon: ${props.name}`);
    return null;
  }
  return defineAsyncComponent(loader);
});
</script>

<template>
  <component :is="iconComponent" v-bind="$attrs" />
</template>
