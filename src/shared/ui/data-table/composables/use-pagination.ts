import { computed, toRefs, type Ref, type ComputedRef } from 'vue';

import type { QueryParams } from '@/shared/types/api';
import type { Emits } from '../BaseDataTable.vue';

interface UsePaginationProps {
    pagination: ComputedRef<QueryParams["paginationParams"]>
    totalItems: Ref<number | undefined>
    emit: Emits
}

export function usePagination({
    pagination,
    totalItems,
    emit,
}: UsePaginationProps) {
    const paginationText = computed(() => {
        if (!pagination.value) {
            return '';
        }
    
        const { page, limit } = toRefs(pagination.value);
    
        if (!totalItems.value) {
            return '';
        }
    
        const firstItem = (page.value * limit.value) - limit.value + 1;
        const lastItem = Math.min(page.value * limit.value, totalItems.value);
    
        return `Showing ${firstItem} to ${lastItem} of ${totalItems.value} entries`;
    });

    function onChangePage(newPage: number) {
        emit('update:options', {
            paginationParams: {
                page: newPage,
                limit: pagination.value?.limit as number
            },
        });
    }

    return {
        paginationText,
        onChangePage,
    };
}
