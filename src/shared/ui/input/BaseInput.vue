<script setup lang="ts">
import {
  ref,
  computed,
  useTemplateRef,
} from 'vue';
import { useElementHover } from '@vueuse/core';

import { useMultiple } from './composables/use-multiple';
import BaseInputTags from './BaseInputTags.vue';

interface Props {
  id?: string
  type?: string
  name?: string
  placeholder?: string
  disabled?: boolean
  block?: boolean
  multiple?: boolean
  clearable?: boolean
  size?: 'md' | 'lg'
  error?: string
}

const {
  type = 'text',
  disabled,
  block,
  multiple,
  clearable,
  size = 'md',
  error,
} = defineProps<Props>();

const emit = defineEmits(['focus', 'blur', 'clear']);

const model = defineModel<string | string[]>({
  default: '',
});

const inputEl = useTemplateRef<HTMLInputElement>('input');
const inputValue = ref('');

const isFocused = ref(false);
const isHovered = useElementHover(inputEl);

const { addItem, deleteItem } = useMultiple(model, () => multiple);

const classes = computed(() => {
  const result = [
    `base-input--size--${size}`,
  ];

  if (isFocused.value) {
    result.push('base-input--focus');
  }
  if (isHovered.value) {
    result.push('base-input--hover');
  }
  if (disabled) {
    result.push('base-input--disabled');
  }
  if (block) {
    result.push('base-input--block');
  }
  if (error) {
    result.push('base-input--with-error');
  }

  return result;
});

const showClearButton = computed(() => {
  const isAlreadyClean = multiple
    ? Array.isArray(model.value) && model.value.length === 0 && inputValue.value === ''
    : model.value === '';

  return clearable && !isAlreadyClean;
});

function onInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const value = target.value;

  if (multiple) {
    inputValue.value = value;
  } else {
    model.value = value;
  }
}

function onFocus() {
  isFocused.value = true;
  emit('focus');
}

function onBlur() {
  isFocused.value = false;
  emit('blur');
}

function onClickClear() {
  if (multiple) {
    inputValue.value = '';
    model.value = [];
  } else {
    model.value = '';
  }

  emit('clear');
}

function onEnter(e: KeyboardEvent) {
  if (multiple) {
    e.preventDefault();

    const newValue = inputValue.value.trim();
    if (!newValue) {
      return;
    }

    addItem(newValue);
    inputValue.value = '';
  }
}

function onDeleteItem(value: string) {
  deleteItem(value);
  inputEl.value?.focus();
}
</script>

<template>
  <div class="base-input" :class="classes">
    <div
      v-if="$slots.prefix"
      class="base-input__prefix"
    >
      <slot name="prefix" />
    </div>
    <div class="base-input__body">
      <BaseInputTags
        v-if="multiple && Array.isArray(modelValue)"
        :items="(model as string[])"
        @delete="onDeleteItem"
      />
      <input
        ref="input"
        :key="multiple ? 'multi' : 'single'"
        :value="multiple ? inputValue : model"
        :id="id"
        :type="type || 'text'"
        :name="name"
        :placeholder="placeholder"
        :disabled="disabled"
        class="base-input__input"
        @input="onInput"
        @keydown.enter="onEnter"
        @focus="onFocus"
        @blur="onBlur"
      >
    </div>
    <div
      v-if="$slots.suffix"
      class="base-input__suffix"
    >
      <slot name="suffix" />
    </div>
    <button
      v-show="showClearButton"
      type="button"
      class="base-input__clear-btn"
      @click.stop="onClickClear"
    >
      <BaseIcon name="Close" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
.base-input {
  position: relative;
  width: 320px;
  max-width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;

  background-color: #FFFFFF;
  border: 1px solid var(--color-input-border);
  border-radius: 8px;

  transition: all .3s ease;
  box-sizing: border-box;

  &__body {
    flex-grow: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  &__input {
    display: block;
    flex-grow: 1;

    font-size: 14px;
    line-height: 22px;
    color: var(--color-dark-01);

    border: none;

    &:focus {
      outline: none;
    }
  }

  &__clear-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 16px;
    height: 16px;
    padding: 0;

    background-color: transparent;
    border: none;
    cursor: pointer;
  }

  &--hover, &--focus {
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  }

  &--focus {
    border-color: var(--color-input-border-focus);
  }

  &--disabled {
    color: #CFD1D4;
    pointer-events: none;
    background-color: var(--color-light-01-80);

    .base-input__input {
      background-color: var(--color-light-01-80);
    }
  }

  &--block {
    width: 100%;
  }

  &--size {
    &--xs {
      padding: 2px 8px;
      min-height: 28px;
      .base-input__input {
        font-size: 12px;
        line-height: 20px;
      }
    }
    &--sm {
      padding: 4px 8px;
      min-height: 32px;
    }
    &--md {
      padding: 8px 12px;
      min-height: 42px;
    }
    &--lg {
      padding: 8px 20px;
      min-height: 54px;
    }
  }

  &--with-error {
    border-color: var(--color-input-border-error);
  }
}
</style>
