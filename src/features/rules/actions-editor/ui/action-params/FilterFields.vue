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
    fields: string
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

const fieldsLocal = ref(params?.fields || '');
const internalNodeLocal = ref(params?.internalNode || '');
const isIterateInternalNodeLocal = ref(params?.isIterateInternalNode || false);

const paramsLocal = computed(() => ({
    operator: filterOperator.value,
    fields: fieldsLocal.value,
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
    <div class="filter-fields">
        <BaseSelect
            v-model="filterOperator"
            :options="filterOperatorOptions"
            class="filter-fields__operator"
        />
        <BaseInput
            v-model="fieldsLocal"
            placeholder="field_name_1,field_name_2"
        />
        <BaseInput
            v-model="internalNodeLocal"
            placeholder="internal node"
        />
        <BaseToggle
            v-model="isIterateInternalNodeLocal"
            class="filter-fields__iterate-inteernal"
        >
            Iterate internal node
        </BaseToggle>
    </div>
</template>

<style lang="scss" scoped>
.filter-fields {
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
