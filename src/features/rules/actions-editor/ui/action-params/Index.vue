<script setup lang="ts">
import { computed } from 'vue';

import { RuleActionName } from '@/entities/rule';

import Default from './Default.vue';
import AddField from './AddField.vue';
import FilterFields from './FilterFields.vue';
import FilterFieldsByValue from './FilterFieldsByValue.vue';

interface Props {
  actionName: RuleActionName
}

const { actionName } = defineProps<Props>();

const model = defineModel<any>();

const ACTION_TYPE_TO_CONTROL_COMPONENT = {
  [RuleActionName.HIDE]: Default,
  [RuleActionName.ADD_FIELD]: AddField,
  [RuleActionName.FILTER_FIELDS]: FilterFields,
  [RuleActionName.FILTER_FIELDS_BY_VALUE]: FilterFieldsByValue,
};

const controlComponent = computed(() => ACTION_TYPE_TO_CONTROL_COMPONENT[actionName] || Default);
</script>

<template>
  <component
    :is="controlComponent"
    :params="model"
    @change="model = $event"
  />
</template>
