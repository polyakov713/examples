<script setup lang="ts">
import { ref } from 'vue';
import JsonEditorVue from 'json-editor-vue';

import { createEmptyConditionGroup, type ConditionsGroup } from '@/entities/rule';

import { useModelJsonView } from '@/shared/composables/use-model-json-view';

import ConditionsBuilder from './ConditionsBuilder.vue';

interface Props {
  errors?: any[]
}

defineProps<Props>();

const model = defineModel<ConditionsGroup[]>({
  default: () => [createEmptyConditionGroup()],
});

const { jsonObject } = useModelJsonView(model);

const editMode = ref('chart');
const editModeOptions = [
  {
    text: 'Chart',
    value: 'chart',
  },
  {
    text: 'JSON',
    value: 'json',
  },
];

function onChangeConditions(newJSONObject: ConditionsGroup[]) {
  model.value = newJSONObject;
}
</script>

<template>
  <section class="rule-conditions-editor">
    <header class="rule-conditions-editor__header">
      <h3 class="rule-conditions-editor__title">
        Conditions
      </h3>
      <BaseTabs
        v-model="editMode"
        :options="editModeOptions"
      />
    </header>
    <div class="rule-conditions-editor__body">
      <ConditionsBuilder
        v-if="editMode === 'chart'"
        :conditions="model"
        :errors="errors"
        @change="onChangeConditions"
      />
      <JsonEditorVue
        v-else
        v-model="jsonObject"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.rule-conditions-editor {
  padding: 20px 0;

  &__header {
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__title {
    margin: 0;
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
  }
}
</style>
