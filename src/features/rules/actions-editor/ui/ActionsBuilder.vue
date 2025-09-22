<script setup lang="ts">
import { createEmptyAction, type RuleAction } from '@/entities/rule';

import ActionSingle from './ActionSingle.vue';

const model = defineModel<RuleAction[]>({
  default: [],
});

interface Props {
  errors?: any[]
}

const { errors } = defineProps<Props>();

// ATTENTION: We have to trigger full revrite model because of validation requirements in RuleForm
function onChangeAction(actionIndex: number, newAction: RuleAction) {
  if (actionIndex !== -1) {
    model.value = model.value.map((action, index) =>
      index === actionIndex ? newAction : action
    );
  }
}

function onRemoveAction(actionIndex: number) {
  if (actionIndex !== -1) {
    model.value = model.value.filter((_, index) => index !== actionIndex);
  }
}

function addNewAction() {
  const newAction = createEmptyAction();

  model.value = [...model.value, newAction];
}
</script>

<template>
  <div class="actions-builder">
    <ul class="actions-builder__list">
      <li
        v-for="(action, index) in model"
        :key="index"
        class="actions-builder__list-item"
      >
        <ActionSingle
          :action="action"
          :errors="errors && errors[index]"
          @change="onChangeAction(index, $event)"
          @remove="onRemoveAction(index)"
        />
      </li>
    </ul>
    <footer class="actions-builder__footer">
      <BaseButton
        type="secondary"
        size="sm"
        rounded
        @click="addNewAction"
      >
        Add new
      </BaseButton>
    </footer>
  </div>
</template>

<style lang="scss" scoped>
.actions-builder {
  padding: 20px;
  border: 1px solid var(--color-input-border);
  border-radius: 8px;

  &__list-item {
    &:not(:last-child) {
      margin-bottom: 12px;
    }
  }

  &__footer {
    margin-top: 12px;
    display: flex;
    align-items: center;
    column-gap: 16px;
  }
}
</style>
