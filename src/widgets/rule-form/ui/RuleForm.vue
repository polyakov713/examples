<script setup lang="ts">
import { computed, shallowReactive } from 'vue';
import { useForm, useFieldArray } from 'vee-validate';

import { convertToNestedObject } from '@/shared/utils/data-structures';

import { RuleConditionsEditor } from '@/features/rules/conditions-editor';
import { RuleActionsEditor } from '@/features/rules/actions-editor';

import {
  ruleSchema,
  createEmptyConditionGroup,
  createEmptyAction,
  type RuleFormData,
  type ConditionsGroup,
  type RuleAction,
} from '@/entities/rule';

interface Props {
  isLoading?: boolean
  initialData?: RuleFormData | null
}

const { initialData } = defineProps<Props>();

const emit = defineEmits<{
  submit: [formData: RuleFormData]
  cancel: []
}>();

const { handleSubmit, defineField, errors } = useForm({
  validationSchema: ruleSchema,
  initialValues: initialData || {
    name: '',
    description: '',
    conditions: [createEmptyConditionGroup()],
    actions: [createEmptyAction()],
  },
});

const [name, nameAttrs] = defineField('name');
const [description, descriptionAttrs] = defineField('description');

const { fields: conditionsFields, replace: replaceConditions } = useFieldArray<ConditionsGroup>('conditions');
const conditions = computed({
  get: () => conditionsFields.value.map(field => field.value),
  set: (newValue) => replaceConditions(newValue),
});

const { fields: actionsFields, replace: replaceActions } = useFieldArray<RuleAction>('actions');
const actions = computed({
  get: () => actionsFields.value.map(field => field.value),
  set: (newValue) => replaceActions(newValue),
});

const nestedErrors = computed(() => shallowReactive(convertToNestedObject(errors.value)));

const onSubmit = handleSubmit(formData => {
  emit('submit', formData);
});
</script>

<template>
  <BaseForm
    class="rule-form"
    :disabled="isLoading"
    align-footer="left"
    @cancel="$emit('cancel')"
    @submit="onSubmit"
  >
    <BaseFormRow>
      <BaseField
        v-model="name"
        v-bind="nameAttrs"
        :error="errors.name"
        label="Rule name"
        id="name"
        placeholder="Name"
        horizontal
        required
      />
    </BaseFormRow>
    <BaseFormRow>
      <BaseField
        v-model="description"
        v-bind="descriptionAttrs"
        :error="errors.description"
        label="Description"
        id="description"
        placeholder="Description"
        horizontal
        required
      />
    </BaseFormRow>
    <RuleConditionsEditor
      v-model="conditions"
      :errors="nestedErrors.conditions"
    />
    <RuleActionsEditor
      v-model="actions"
      :errors="nestedErrors.actions"
    />
  </BaseForm>
</template>