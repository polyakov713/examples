<script setup lang="ts">
import { computed, useAttrs } from 'vue';
import { omit } from 'lodash-es';

interface Props {
  label?: string
  id?: string
  required?: boolean
  error?: string
  horizontal?: boolean
}

defineOptions({ inheritAttrs: false });

const {
  label,
  required,
  horizontal,
  error,
} = defineProps<Props>();

const model = defineModel();

const attrs = useAttrs();

const classes = computed(() => {
  const result = [attrs.class];

  if (horizontal) {
    result.push('base-field--horizontal');
  }
  if (error) {
    result.push('base-field--with-error');
  }

  return result;
});

const sanitizedAttrs = omit(attrs, ['class']);
</script>

<template>
  <div
    class="base-field"
    :class="classes"
  >
    <label
      v-if="label !== undefined"
      :for="id"
      class="base-field__label"
    >
      {{ label }} <span v-if="required" class="base-field__asterisk">*</span>
    </label>
    <div class="base-field__body">
      <slot :error="error">
        <BaseInput
          v-model="model"
          :id="id"
          :error="error"
          v-bind="sanitizedAttrs"
        />
      </slot>
      <span v-if="error" class="base-field__error">
        {{ error }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.base-field {
  position: relative;

  &__label {
    display: inline-block;
    padding-bottom: 4px;
    cursor: pointer;
  }

  &:not(:last-child) {
    margin-bottom: 16px;
  }

  &--horizontal {
    display: flex;
    align-items: center;
    column-gap: 4px;

    .base-field__label {
      width: 220px;
    }
  }

  &__error {
    display: inline-block;

    font-size: 10px;
    line-height: 20px;
    color: var(--color-red-100);
  }

  &__asterisk {
    color: var(--color-red-100);
  }
}
</style>
