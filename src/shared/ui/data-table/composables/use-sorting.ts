import { type QueryParams, Order } from '@/common/types/api';

import type { Emits } from '../BaseDataTable.vue';

interface UseSortingProps {
    sort: ComputedRef<QueryParams['sortOrder']>
    emit: Emits
}

export function useSorting({
    sort,
    emit
}: UseSortingProps) {
    function onChangeSort(field: string, direction: Order) {
        const newSorting = isSortingActive(field, direction)
            ? undefined
            : { field, direction };
    
        emit('update:options', {
            sortOrder: newSorting,
        });
    }
    
    function isSortingActive(field: string, direction: Order) {
        return sort.value?.field === field && sort.value.direction === direction;
    }

    return {
        onChangeSort,
        isSortingActive,
    };
}
