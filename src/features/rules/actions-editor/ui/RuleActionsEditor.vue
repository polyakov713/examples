<script setup lang="ts">
import { ref } from 'vue';
import JsonEditorVue from 'json-editor-vue';

import { type RuleAction } from '@/entities/rule';

import { useModelJsonView } from '@/shared/composables/use-model-json-view';
import ActionsBuilder from './ActionsBuilder.vue';

const model = defineModel<RuleAction[]>();

interface Props {
  errors?: any[]
}

defineProps<Props>();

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
</script>

<template>
  <section class="rule-actions-editor">
    <header class="rule-actions-editor__header">
      <h3 class="rule-actions-editor__title">
        Actions
      </h3>
      <BaseTabs
        v-model="editMode"
        :options="editModeOptions"
      />
    </header>
    <div class="rule-actions-editor__body">
      <ActionsBuilder
        v-if="editMode === 'chart'"
        v-model="model"
        :errors="errors"
      />
      <JsonEditorVue
        v-else
        v-model="jsonObject"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.rule-actions-editor {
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
