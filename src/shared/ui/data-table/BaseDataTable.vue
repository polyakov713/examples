<script setup lang="ts">
import { BasePagination } from '@/common/ui/pagination';
import { type QueryParams, type FiltersModelItem, Order } from '@/common/types/api';

import { usePagination } from './composables/use-pagination';
import { useSorting } from './composables/use-sorting';
import BaseDataTableFilters from './BaseDataTableFilters.vue';
import type { FilterConfig } from './types';

interface ColumnConfig {
    name: string
    label: string
    sortable?: boolean
    style?: Record<string, string>
    format?: (content: any) => string
}

interface Props {
    columns: ColumnConfig[]
    data?: Array<any> | null
    isLoading?: boolean
    options?: QueryParams
    totalItems?: number
    filtersConfig?: FilterConfig[]
}

export interface Emits {
    (e: 'update:options', options: QueryParams): void 
}

const { data, totalItems, options } = defineProps<Props>();

const emit = defineEmits<Emits>();

const noData = computed(() => !data || !data.length);

const pagination = computed(() => options?.paginationParams);
const { paginationText, onChangePage } = usePagination({
    pagination,
    totalItems: toRef(() => totalItems),
    emit,
});

const sort = computed(() => options?.sortOrder);
const { onChangeSort, isSortingActive } = useSorting({
    sort,
    emit,
});

function onChangeFilters(newFilters: FiltersModelItem[]) {
    emit('update:options', {
        filters: newFilters,
    });
}
</script>

<template>
    <div class="base-data-table">
        <header v-if="filtersConfig" class="base-data-table__header">
            <slot name="header">
                <BaseDataTableFilters
                    v-if="filtersConfig"
                    :filters-config="filtersConfig"
                    @change-filters="onChangeFilters"
                />
            </slot>
        </header>
        <table class="base-data-table__table">
            <thead>
                <tr>
                    <th
                        v-for="column in columns"
                        :key="column.name"
                        :style="column.style"
                    >
                        <div class="base-data-table__col-title">
                            {{ column.label || column.name }}
                            <div v-if="column.sortable" class="base-data-table__sorting">
                                <span
                                    class="base-data-table__sorting-arrow base-data-table__sorting-arrow--asc"
                                    :class="{ 'base-data-table__sorting-arrow--active': isSortingActive(column.name, Order.Ascending) }"
                                    @click="onChangeSort(column.name, Order.Ascending)"
                                />
                                <span
                                    class="base-data-table__sorting-arrow base-data-table__sorting-arrow--desc"
                                    :class="{ 'base-data-table__sorting-arrow--active': isSortingActive(column.name, Order.Descending) }"
                                    @click="onChangeSort(column.name, Order.Descending)"
                                />
                            </div>
                        </div>
                    </th>
                </tr>
            </thead>
            <tbody>
                <div v-if="isLoading" class="base-data-table__preloader">Loading...</div>
                <template v-if="noData">
                    <tr>
                        <td :colspan="columns.length" class="base-data-table__no-data">NO DATA</td>
                    </tr>
                </template>
                <template v-else>
                    <tr v-for="item in data" :key="item.id">
                        <td v-for="column in columns" :key="column.name">
                            <slot :name="`column-${column.name}`" :item="item">
                                {{ column.format ? column.format(item[column.name]) : item[column.name] }}
                            </slot>
                        </td>
                    </tr>
                </template>
            </tbody>
        </table>
        <slot name="footer">
            <footer v-if="pagination" class="base-data-table__footer">
                <ClientOnly fallback-tag="div">
                    <div class="base-data-table__pagination-info">
                        {{ paginationText }}
                    </div>
                    <BasePagination
                        v-if="totalItems"
                        :model-value="pagination.page"
                        :total-items="totalItems"
                        :per-page="pagination.limit"
                        @update:model-value="onChangePage"
                    />
                </ClientOnly>
            </footer>
        </slot>
    </div>
</template>

<style lang="scss" scoped>
.base-data-table {
    background-color: #FFFFFF;

    &__header {
        padding: 16px 20px;
    }

    &__table {
        width: 100%;
        border: 1px solid var(--color-border);
        border-collapse: collapse;
        border-spacing: 0;
    }

    &__no-data {
        text-align: center;
    }

    &__preloader {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        display: flex;
        align-items: center;
        justify-content: center;

        background-color: #fff;
        text-align: center;
    }

    &__col-title {
        display: flex;
        align-items: center;
        column-gap: 4px;
    }

    &__sorting-arrow {
        display: block;
        width: 0;
        border: 4px solid transparent;
        cursor: pointer;

        &--asc {
            margin-bottom: 4px;
            border-bottom-color: var(--color-input-border);
        }

        &--desc {
            border-top-color: var(--color-input-border);
        }

        &--active {
            &.base-data-table__sorting-arrow--asc {
                border-bottom-color: var(--color-dark);
            }
            &.base-data-table__sorting-arrow--desc {
                border-top-color: var(--color-dark);
            }
        }
    }

    thead {
        tr {
            background-color: var(--color-light-01-80);
        }
    }

    th {
        font-size: 11px;
        line-height: 20px;
        font-weight: normal;
        text-transform: uppercase;
        text-align: left;
    }

    th, td {
        height: 48px;
        padding: 8px 16px;
    }

    tbody {
        position: relative;

        tr {
            border-bottom: 1px solid var(--color-border);

            &:nth-of-type(even) {
                background-color: var(--color-light-01-80);
            }
        }
    }

    &__footer {
        padding: 24px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-radius: 8px;
    }
}
</style>
