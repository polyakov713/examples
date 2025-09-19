<script setup lang="ts">
import IconClose from '@/assets/icons/IconClose.vue';

interface Props {
  items: string[]
}

defineProps<Props>();

defineEmits<{
  'delete': [value: string]
}>();
</script>

<template>
  <ul
    v-if="items && items.length"
    class="base-input-tags"
  >
    <li
      v-for="item in items"
      :key="item"
      class="base-input-tags__item"
    >
      <span class="base-input-tags__item-name">{{ item }}</span>
      <IconClose
        class="base-input-tags__delete"
        @click.native.stop="$emit('delete', item)"
      />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.base-input-tags {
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
    cursor: pointer;
  }
}
</style>
