<script setup lang="ts">
import type { SelectOption, SelectOptionValue } from './types';

interface Props {
  items: SelectOption[]
}

defineProps<Props>();

const emit = defineEmits(['delete']);

function deleteItem(value: SelectOptionValue | SelectOptionValue[]) {
  emit('delete', value);
}
</script>

<template>
  <ul
    v-if="items && items.length"
    class="selected-items"
  >
    <li
      v-for="item in items"
      :key="item.value"
      class="selected-items__item"
    >
      <span class="selected-items__item-name">{{ item.text }}</span>
      <BaseIcon
        name="Close"
        class="selected-items__delete"
        @click.native.stop="deleteItem(item.value)"
      />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.selected-items {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;

  min-width: 0;
  overflow: hidden;

  &__item {
    display: flex;
    align-items: center;
    column-gap: 2px;
    padding: 0 4px;

    font-size: 12px;
    line-height: 20px;
    background-color: var(--color-light-01-60);
    border: 1px solid var(--color-light-01-40);
    border-radius: 4px;
    user-select: none;
  }

  &__delete {
    width: 12px;
    height: 12px;
  }
}
</style>
