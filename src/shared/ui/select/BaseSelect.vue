<script setup lang="ts">
import {
  computed,
  toRef,
  useTemplateRef,
  watch,
} from 'vue';
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
} from '@floating-ui/vue';

import { usePopupActivity } from '@/shared/composables/use-popup-activity';

import { useOptions } from './composables/use-options';
import { useSearch } from './composables/use-search';
import { useMultiple } from './composables/use-multiple';
import SelectedItems from './SelectedItems.vue';
import type { SelectOption, SelectOptionValue } from './types';

export interface BaseSelectProps {
  options: Array<SelectOption>
  placeholder?: string
  disabled?: boolean
  block?: boolean
  optionAll?: boolean
  multiple?: boolean
  localSearch?: boolean
  remoteSearch?: boolean
  error?: string
}

export interface Emits {
  (e: 'change', value: SelectOptionValue | SelectOptionValue[]): void 
  (e: 'search', value: string): void 
}

const {
  options = [],
  placeholder = 'Please select',
  block,
  multiple,
  localSearch,
  remoteSearch,
  error,
} = defineProps<BaseSelectProps>();

const emit = defineEmits<Emits>();

const model = defineModel<SelectOptionValue | SelectOptionValue[]>({ 
  default: null,
});

const rootEl = useTemplateRef<HTMLElement>('root');
const searchEl = useTemplateRef<HTMLInputElement>('search');
const reference = useTemplateRef<HTMLElement>('trigger');
const floating = useTemplateRef<HTMLElement>('floating');
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'bottom-start',
  middleware: [offset(4), flip()],
  whileElementsMounted: autoUpdate,
});

const { isActive, toggleState } = usePopupActivity(rootEl);

const { optionsPrepared, selectedOptions } = useOptions({
  model,
  optionsRaw: toRef(() => options),
  multiple: toRef(() => multiple),
});

const { searchValue, optionsFiltered } = useSearch(optionsPrepared, emit);

const { addItem, deleteItems } = useMultiple(model, toRef(() => multiple));

const withSearch = computed(() => localSearch || remoteSearch);

const optionsResult = computed(() => {
  if (remoteSearch) {
    return optionsPrepared.value;
  }

  return localSearch ? optionsFiltered.value : optionsPrepared.value;
});

const selectedValueText = computed(() => selectedOptions.value.length ? selectedOptions.value[0].text : '');

const isHiddenInput = computed(() => {
  if (!multiple) {
    return !isActive.value && selectedOptions.value.length > 0;
  } else {
    return !withSearch.value && selectedOptions.value.length > 0;
  }
});

const classes = computed(() => {
  const result = [];

  if (block) {
    result.push('base-select--block');
  }
  if (multiple) {
    result.push('base-select--multiple');
  }
  if (isActive.value) {
    result.push('base-select--active');
  }
  if (error) {
    result.push('base-select--with-error');
  }

  return result;
});

// Clean model from invalid values after options update
watch(
  () => options,
  (newOptions) => {
    const validValues = new Set(newOptions.map((opt) => opt.value));

    if (multiple) {
      model.value = (model.value as SelectOptionValue[]).filter((value) => validValues.has(value));
    } else if (!validValues.has(model.value as SelectOptionValue)) {
      model.value = null;
    }
  },
  { deep: true }
);

watch(model, () => {
  emit('change', model.value);
});

function onClickTrigger() {
  toggleState();

  if (isActive.value) {
    searchEl.value?.focus();
  }
}

function onClickOption(optionValue: SelectOptionValue) {
  if (multiple) {
    addItem(optionValue);

    searchValue.value = '';
    searchEl.value?.focus();
  } else {
    model.value = optionValue;
    toggleState();
  }
}
</script>

<template>
  <div
    ref="rootEl"
    class="base-select"
    :class="classes"
  >
    <div
      ref="trigger"
      class="base-select__trigger"
      :class="{ 'base-select__trigger--disabled': disabled }"
      @click.stop="onClickTrigger"
    >
      <SelectedItems
        v-if="multiple"
        :items="selectedOptions"
        @delete="deleteItems"
      />
      <span v-else-if="selectedValueText && isHiddenInput" class="base-select__selected-value">{{ selectedValueText }}</span>
      <input
        ref="search"
        v-show="!isHiddenInput"
        v-model="searchValue"
        type="text"
        :placeholder="selectedOptions.length ? '' : placeholder"
        :disabled="!withSearch"
        class="base-select__search"
      >
      <BaseIcon name="Chevron" class="base-select__trigger-icon" />
    </div>
    <div
      v-if="isActive"
      ref="floating"
      :style="floatingStyles"
      class="base-select__content"
    >
      <ul class="base-select__options-list">
        <li v-for="option in optionsResult">
          <button
            type="button"
            class="base-select__options-item"
            :class="{ 'base-select__options-item--selected': option.isSelected }"
            @click="onClickOption(option.value)"
          >
            {{ option.text }}
          </button>
        </li>
        <li v-if="optionAll">
          <button
            type="button"
            class="base-select__options-item"
            :class="{ 'base-select__options-item--selected': modelValue === null }"
            @click="onClickOption(null)"
          >
            All
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.base-select {
  --select-bg: #FFFFFF;
  position: relative;
  width: 320px;
  max-width: 100%;

  &__trigger {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;

    width: 100%;
    min-height: 42px;
    height: 100%;
    padding: 0 12px;
    padding-right: 32px;

    font-size: 16px;
    line-height: 24px;
    color: var(--color-secondary-600);
    text-align: left;
    white-space: nowrap;

    background-color: var(--select-bg);
    border: 1px solid var(--color-input-border);
    border-radius: 8px;

    transition: all .3s ease;
    cursor: pointer;

    &:hover {
      box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
    }

    &--disabled {
      color: #CFD1D4;
      pointer-events: none;

      .base-select__trigger-icon {
        fill: #CFD1D4;
      }
    }
  }

  &__selected-value {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__trigger-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    width: 10px;
  }

  &__search {
    min-width: 100px;
    flex-grow: 1;
    font-size: inherit;
    border: none;
    background-color: var(--select-bg);

    &:focus {
      outline: none;
    }

    &:disabled {
      pointer-events: none;
    }
  }

  &__content {
    min-width: 100%;
    min-height: 50px;
    max-height: 400px;
    overflow: auto;

    background-color: #FFFFFF;
    border-radius: 6px;
    box-shadow: 0px 6px 16px 0px #00000014, 0px 3px 6px -4px #0000001F;
    z-index: 2;
  }

  &__options-item {
    width: 100%;
    height: 36px;
    padding: 0 12px;

    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    border: none;
    background-color: transparent;
    transition: background-color .2s ease;
    cursor: pointer;

    &:hover {
      background-color: var(--color-select-hover);
    }

    &--selected {
      background-color: var(--color-select-active) !important;
    }
  }

  &--active {
    .base-select__trigger {
      border-color: var(--color-input-border-focus);
      box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
    }
  }

  &--block {
    width: 100%;
  }

  &--multiple {
    .base-select__trigger {
      min-height: 42px;
      height: auto;
      padding-top: 8px;
      padding-bottom: 8px;
    }
  }

  &--with-error {
    .base-select__trigger {
      border-color: var(--color-input-border-error);
    }
  }
}
</style>
