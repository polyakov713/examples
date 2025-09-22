<script setup lang="ts">
interface TabsOption {
  text: string
  value: string | number
}

interface BaseTabsProps {
  options: TabsOption[]
  disabled?: boolean
}

const { options } = defineProps<BaseTabsProps>();

const model = defineModel<string | number>({ default: null });
</script>

<template>
  <div class="base-tabs">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="base-tabs__button"
      :class="{ 'base-tabs__button--active': option.value === model }"
      @click="model = option.value"
    >
      {{ option.text  }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.base-tabs {
  display: flex;
  height: 40px;

  &__button {
    height: 100%;
    padding: 0 16px;

    font-size: 16px;
    line-height: 24px;

    background-color: #ffffff;
    border: 1px solid var(--color-input-border);
    border-left: none;
    cursor: pointer;

    &:first-child {
      border-left: 1px solid var(--color-input-border);
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }

    &:last-child {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }

    &--active {
      background-color: var(--color-dark);
      color: #ffffff;
      border-color: var(--color-dark);
    }
  }
}
</style>
