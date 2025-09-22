<script setup lang="ts">
import { computed } from 'vue';

import type { ConditionsGroup as ConditionsGroupType } from '@/entities/rule';

import ConditionsGroup from './ConditionsGroup.vue';

interface Props {
  conditions: ConditionsGroupType[]
  errors?: any[]
}

const { conditions, errors } = defineProps<Props>();

const emit = defineEmits<{
  'change': [model: ConditionsGroupType[]]
}>();

const rootGroup = computed(() => conditions[0]);
const rootGroupErrors = computed(() => errors && errors[0]);

function onChangeRootGroup(newRootGroup: ConditionsGroupType) {
  emit('change', [newRootGroup]);
}
</script>

<template>
  <div class="conditions-builder">
    <ConditionsGroup
      v-if="rootGroup"
      :identifier="rootGroup.identifier"
      :groups="rootGroup.groups"
      :items="rootGroup.items"
      :errors="rootGroupErrors"
      @change="onChangeRootGroup"
    />
  </div>
</template>
