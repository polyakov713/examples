<script setup lang="ts">
import { ref } from 'vue';

import { type FiltersModelItem, Operator } from '@/shared/types/api';

import { BaseSelect } from '../select';
import type { FilterConfig } from './types';

interface Props {
    filtersConfig: FilterConfig[]
}

const { filtersConfig } = defineProps<Props>();

const emit = defineEmits<{
    'change-filters': [model: FiltersModelItem[]]
}>();

const localFilters = ref<FiltersModelItem[]>(filtersConfig.map((filter) => ({
    field: filter.field,
    operator: Operator.Equals,
    value: null,
})));

function emitFilters() {
    emit('change-filters', localFilters.value);
}
</script>

<template>
    <div class="data-table-filters">
        <BaseSelect
            v-for="(filter, index) in filtersConfig"
            :key="filter.field"
            v-model="localFilters[index].value"
            :options="filter.options"
            :placeholder="filter.label"
            option-all
            class="data-table-filters__select"
            @change="emitFilters"
        />
    </div>
</template>

<style lang="scss" scoped>
.data-table-filters {
    display: flex;
    gap: 8px;

    &__select {
        width: auto;
    }
}
</style>
