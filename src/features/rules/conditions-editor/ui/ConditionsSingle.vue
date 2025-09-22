<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useDebounceFn } from '@vueuse/core';
import { isEqual } from 'lodash-es';

import { ConditionOperator, ConditionValueControl, type Condition } from '@/entities/condition';
import { type ConditionErrors } from '@/entities/rule';

import { useSubjectOptions } from '../composables/use-subject-options';
import { useOperatorOptions } from '../composables/use-operator-options';
import { useValueControl } from '../composables/use-value-control';
import { useValueOptions } from '../composables/use-value-options';

interface Props {
  condition: Condition
  errors?: ConditionErrors
}

const { condition } = defineProps<Props>();

const emit = defineEmits<{
  'change': [model: Condition]
  'remove': []
}>();

const emitChange = useDebounceFn((value: Condition) => {
  emit('change', value);
}, 200);

const { subjectOptions } = useSubjectOptions();
const subject = ref(condition.subject);

const { operatorOptions } = useOperatorOptions(subject);
const operator = ref(condition.operator);

const {
  valueControl,
  valueControlProps,
  isValueControlDisabled,
} = useValueControl(subject, operator);
const { valueOptions } = useValueOptions(subject);
const value = ref(condition.value);

watch(subject, () => {
  value.value = '';
});

watch(operator, () => {
  if (operator.value === ConditionOperator.IsNull) {
    value.value = '';
  }
});

const conditionLocal = computed<Condition>(() => ({
  ...condition,
  subject: subject.value,
  operator: operator.value,
  value: value.value,
}));

watch(conditionLocal, (value, oldValue) => {
  if (!isEqual(value, oldValue)) {
    emitChange(value);
  }
}, { deep: true });
</script>

<template>
  <div class="conditions-single">
    <BaseSelect
      v-model="subject"
      :options="subjectOptions"
      placeholder="Subject"
      :error="errors?.subject"
      class="conditions-single__subject"
    />
    <BaseSelect
      v-model="operator"
      :options="operatorOptions"
      :error="errors?.operator"
      class="conditions-single__operator"
    />
    <div class="conditions-single__value">
      <BaseSelect
        v-if="valueControl === ConditionValueControl.SELECT"
        v-model="value"
        :options="valueOptions"
        :disabled="isValueControlDisabled"
        block
        :error="errors?.value"
        v-bind="valueControlProps"
      />
      <BaseInput
        v-else-if="valueControl === ConditionValueControl.TEXT"
        v-model="value"
        :disabled="isValueControlDisabled"
        block
        :error="errors?.value"
        v-bind="valueControlProps"
      />
    </div>
    <BaseButton
      type="secondary"
      class="conditions-single__remove"
      @click="$emit('remove')"
    >
      Remove
    </BaseButton>
  </div>
</template>

<style lang="scss" scoped>
.conditions-single {
  display: flex;
  align-items: flex-start;
  column-gap: 12px;

  &__subject {
    flex-shrink: 0;
  }

  &__operator {
    width: 180px;
    flex-shrink: 0;
  }

  &__value {
    flex-grow: 1;
    display: flex;
    align-items: center;
  }
}
</style>
