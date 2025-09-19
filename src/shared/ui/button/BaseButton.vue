<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  nativeType?: 'button' | 'submit' | 'reset' | undefined
  disabled?: boolean
  type?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  color?: 'default' | 'positive' | 'negative'
  block?: boolean
  rounded?: boolean
}

const {
  nativeType = 'button',
  type = 'primary',
  size = 'md',
  color = 'default',
  block,
  rounded,
} = defineProps<Props>();

defineEmits(['click']);

const classes = computed(() => {
  const result = [
    `base-button--type--${type}`,
    `base-button--size--${size}`,
    `base-button--color--${color}`,
  ];

  if (block) {
    result.push('base-button--block');
  }
  if (rounded) {
    result.push('base-button--rounded');
  }

  return result;
});
</script>

<template>
  <button
    class="base-button"
    :class="classes"
    :type="nativeType"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.base-button {
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 4px;
  padding: 0px 16px;

  font-weight: 500;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all .3s ease;

  &--type {
    &--primary {
      background-color: var(--button-bg);

      &:hover {
        background-color: var(--button-bg-hover);
      }
    }
    &--secondary {
      background-color: #FFF;
      border: 1px solid var(--color-input-border);
      --button-color: var(--color-text) !important;

      &:hover {
        border: 1px solid var(--button-border);
        background-color: var(--button-bg-secondary);
      }

      &:disabled {
        color: inherit !important;
        background-color: #FFF !important;
        border: 1px solid var(--color-input-border) !important;
        opacity: 0.5;
      }
    }
    &--ghost {
      background-color: transparent;
      border: none;
      color: var(--button-color-ghost) !important;
    }
  }

  &--size {
    &--sm {
      height: 28px;
      padding: 0 10px;
      font-size: 12px;
      line-height: 20px;
    }
    &--md {
      height: 40px;
      padding: 0 16px;
      font-size: 14px;
      line-height: 22px;
    }
    &--lg {
      height: 44px;
      padding: 0 16px;
      font-size: 16px;
      line-height: 24px;
    }
  }

  &--color {
    &--default {
      --button-bg: var(--color-green);
      --button-bg-hover: var(--color-green-darken);
      --button-bg-secondary: rgba(56, 254, 135, 0.2);
      --button-color: var(--color-text);
      --button-color-disabled: rgba(25, 25, 25, 0.2);
      --button-color-ghost: var(--color-text);
      --button-border: var(--color-green);
    }
    &--positive {
      --button-bg: var(--color-green);
      --button-bg-hover: var(--color-green-darken);
      --button-bg-secondary: rgba(56, 254, 135, 0.2);
      --button-color: var(--color-text);
      --button-color-disabled: rgba(25, 25, 25, 0.2);
      --button-color-ghost: var(--color-green);
      --button-border: var(--color-green-darken);
    }
    &--negative {
      --button-bg: var(--color-red-80);
      --button-bg-hover: var(--color-red-100);
      --button-bg-secondary: rgba(225, 71, 71, 0.2);
      --button-color: var(--text-contrast);
      --button-color-disabled: var(--text-contrast);
      --button-color-ghost: var(--color-red-80);
      --button-border: var(--color-red-100);
    }
  }

  &--block {
    width: 100%;
  }

  &--rounded {
    &.base-button--size--sm {
      border-radius: 14px;
    }
    &.base-button--size--md {
      border-radius: 20px;
    }
    &.base-button--size--lg {
      border-radius: 22px;
    }
  }

  &:focus {
    outline: none;
  }

  &:disabled {
    pointer-events: none;
  }
}
</style>
