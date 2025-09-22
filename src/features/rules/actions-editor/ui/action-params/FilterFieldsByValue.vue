<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useDebounceFn } from '@vueuse/core';
import { capitalize } from 'lodash-es';

enum FilterFieldsOperator {
    KEEP = 'keep',
    REMOVE = 'remove',
}

interface FilterFieldsParams {
    operator: FilterFieldsOperator
    fieldName: string
    fieldValues: string
    internalNode: string
    isIterateInternalNode: boolean
}

interface Props {
    params: FilterFieldsParams | null
}

const { params } = defineProps<Props>();

const emit = defineEmits<{
    'change': [value: FilterFieldsParams]
}>();

const filterOperator = ref(params?.operator || FilterFieldsOperator.REMOVE);
const filterOperatorOptions = computed(() => Object.values(FilterFieldsOperator).map((value) => ({
    value,
    text: capitalize(value),
})));

const fieldNameLocal = ref(params?.fieldName || '');
const fieldValuesLocal = ref(params?.fieldValues || '');
const internalNodeLocal = ref(params?.internalNode || '');
const isIterateInternalNodeLocal = ref(params?.isIterateInternalNode || false);

const paramsLocal = computed(() => ({
    operator: filterOperator.value,
    fieldName: fieldNameLocal.value,
    fieldValues: fieldValuesLocal.value,
    internalNode: internalNodeLocal.value,
    isIterateInternalNode: isIterateInternalNodeLocal.value,
}));

const emitChange = useDebounceFn((value: FilterFieldsParams) => {
    emit('change', value);
}, 200);

watch(paramsLocal, (value) => {
    emitChange(value);
}, { deep: true });
</script>

<template>
    <div class="filter-fields-by-value">
        <BaseSelect
            v-model="filterOperator"
            :options="filterOperatorOptions"
            class="filter-fields-by-value__operator"
        />
        <BaseInput
            v-model="fieldNameLocal"
            placeholder="field_name"
            class="filter-fields-by-value__input"
        />
        <BaseInput
            v-model="fieldValuesLocal"
            placeholder="value_1,value_2"
            class="filter-fields-by-value__input"
        />
        <BaseInput
            v-model="internalNodeLocal"
            placeholder="internal node"
            class="filter-fields-by-value__input"
        />
        <BaseToggle
            v-model="isIterateInternalNodeLocal"
            class="filter-fields-by-value__iterate-inteernal"
        >
            Iterate internal node
        </BaseToggle>
    </div>
</template>

<style lang="scss" scoped>
.filter-fields-by-value {
    display: flex;
    align-items: center;
    column-gap: 12px;

    &__operator {
        width: 120px;
    }

    &__iterate-inteernal {
        flex-shrink: 0;
    }
}
</style>
