<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useDebounceFn } from '@vueuse/core';
import { isEqual } from 'lodash-es';

import { type RuleAction, type RuleActionErrors } from '@/entities/rule';

import { useActionNameOptions } from '../composables/use-action-name-options';
import ActionParams from './action-params/Index.vue';

interface Props {
  action: RuleAction
  errors?: RuleActionErrors
}

const { action } = defineProps<Props>();

const emit = defineEmits<{
  'change': [model: RuleAction]
  'remove': []
}>();

const emitChange = useDebounceFn((value: RuleAction) => {
  emit('change', value);
}, 200);

const { actionNameOptions } = useActionNameOptions();
const name = ref(action.name);

const actionData = ref(action.data);

const actionLocal = computed<RuleAction>(() => ({
  ...action,
  name: name.value,
  data: actionData.value,
}));

watch(actionLocal, (value, oldValue) => {
  if (!isEqual(value, oldValue)) {
    emitChange(value);
  }
}, { deep: true });
</script>

<template>
  <div class="action-single">
    <BaseSelect
      v-model="name"
      :options="actionNameOptions"
      placeholder="Action name"
      :error="errors?.name"
      class="action-single__name"
    />
    <div class="action-single__params">
      <ActionParams
        v-if="name"
        v-model="actionData"
        :action-name="name"
        class="action-single__params-control"
      />
    </div>
    <BaseButton
      type="secondary"
      class="action-single__remove"
      @click="$emit('remove')"
    >
      Remove
    </BaseButton>
  </div>
</template>

<style lang="scss" scoped>
.action-single {
  display: flex;
  align-items: flex-start;
  column-gap: 12px;

  &__params {
    min-width: 0;
    flex-grow: 1;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }

  &__params-control {
    max-width: 100%;
  }

  &__remove {
    flex-shrink: 0;
  }
}
</style>
