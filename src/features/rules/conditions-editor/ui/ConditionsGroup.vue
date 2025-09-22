<script setup lang="ts">
import { reactive, watch } from 'vue';
import { cloneDeep } from 'lodash-es';

import { type Condition } from '@/entities/condition';
import {
  createEmptyConditionGroup,
  createEmptyCondition,
  GroupCombinator,
  type ConditionsGroup,
  type ConditionGroupErrors,
} from '@/entities/rule';

import { useCombinatorOptions } from '../composables/use-combinator-options';
import ConditionsSingle from './ConditionsSingle.vue';

interface Props {
  identifier: ConditionsGroup['identifier']
  items: ConditionsGroup['items']
  groups?: ConditionsGroup['groups']
  combinator?: GroupCombinator
  nestingLevel?: number
  errors?: ConditionGroupErrors
}

const {
  identifier,
  combinator = GroupCombinator.AND,
  items,
  groups,
  nestingLevel = 0,
} = defineProps<Props>();

const emit = defineEmits<{
  'change': [model: ConditionsGroup]
  'remove': []
}>();

const { combinatorOptions } = useCombinatorOptions();

const groupLocal = reactive<ConditionsGroup>({
  identifier,
  combinator,
  groups: groups && cloneDeep(groups),
  items: cloneDeep(items),
});

watch(groupLocal, (newValue) => {
  emit('change', newValue);
}, { deep: true });

function onChangeNestedGroup(newGroup: ConditionsGroup) {
  if (!groupLocal.groups) {
    return;
  }

  const index = groupLocal.groups.findIndex(group => group.identifier === newGroup.identifier);
  if (index !== -1) {
    groupLocal.groups[index] = newGroup;
  }
}

function onRemoveNestedGroup(identifier: ConditionsGroup['identifier']) {
  if (!groupLocal.groups) {
    return;
  }

  const index = groupLocal.groups.findIndex(group => group.identifier === identifier);
  if (index !== -1) {
    groupLocal.groups.splice(index, 1);
  }
}

function onChangeNestedCondition(newCondition: Condition) {
  if (!groupLocal.items) {
    return;
  }

  const index = groupLocal.items.findIndex(item => item.identifier === newCondition.identifier);
  if (index !== -1) {
    groupLocal.items[index] = newCondition;
  }
}

function onRemoveNestedCondition(identifier: Condition['identifier']) {
  if (!groupLocal.items) {
    return;
  }

  const index = groupLocal.items.findIndex(item => item.identifier === identifier);
  if (index !== -1) {
    groupLocal.items.splice(index, 1);
  }
}

function addNewCondition(type: 'single' | 'group' = 'single') {
  if (type === 'single') {
    if (Array.isArray(groupLocal.items)) {
      groupLocal.items.push(createEmptyCondition());
    } else {
      groupLocal.items = [createEmptyCondition()];
    }
  } else {
    if (Array.isArray(groupLocal.groups)) {
      groupLocal.groups.push(createEmptyConditionGroup());
    } else {
      groupLocal.groups = [createEmptyConditionGroup()];
    }
  }
}
</script>

<template>
  <section
    class="conditions-group"
    :class="{ 'conditions-group--odd': nestingLevel % 2 === 1 }"
  >
    <header class="conditions-group__header">
      <BaseTabs
        v-show="items?.length || groups?.length"
        v-model="groupLocal.combinator"
        :options="combinatorOptions"
      />
    </header>
    <ul class="conditions-group__list">
      <li
        v-for="(condition, index) in items"
        :key="condition.identifier"
        class="conditions-group__list-item"
      >
        <ConditionsSingle
          :condition="condition"
          :errors="errors && errors.items?.[index]"
          @change="onChangeNestedCondition"
          @remove="onRemoveNestedCondition(condition.identifier)"
        />
      </li>
    </ul>
    <BaseButton
      type="secondary"
      size="sm"
      rounded
      @click="addNewCondition"
    >
      Add new
    </BaseButton>
    <ul class="conditions-group__list">
      <li
        v-for="(group, index) in groups"
        :key="group.identifier"
        class="conditions-group__list-item"
      >
        <ConditionsGroup
          :identifier="group.identifier"
          :items="group.items"
          :groups="group.groups"
          :combinator="group.combinator"
          :nesting-level="nestingLevel + 1"
          :errors="errors && errors.groups?.[index]"
          @change="onChangeNestedGroup"
          @remove="onRemoveNestedGroup(group.identifier)"
        />
      </li>
    </ul>
    <footer class="conditions-group__footer">
      <BaseButton
        type="secondary"
        size="sm"
        rounded
        @click="addNewCondition('group')"
      >
        Add new group
      </BaseButton>
      <BaseButton
        v-if="nestingLevel > 0"
        type="secondary"
        size="sm"
        rounded
        @click="$emit('remove')"
      >
        Remove group
      </BaseButton>
    </footer>
  </section>
</template>

<style lang="scss" scoped>
.conditions-group {
  padding: 20px;
  background-color: #FFFFFF;
  border: 1px solid var(--color-input-border);
  border-radius: 8px;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  &__list {
    &:not(:first-child) {
      margin-top: 12px;
    }
    &:not(:last-child) {
      margin-bottom: 12px;
    }
  }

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

  &--odd {
    background-color: #E5E5E54D;
  }
}
</style>
