<script setup lang="ts">
import { computed } from 'vue';

import IconChevron from '@/assets/icons/IconChevron.vue';

interface Props {
    totalItems: number
    perPage?: number
    maxVisiblePages?: number // excluding first and last pages
}

const { totalItems, perPage = 10, maxVisiblePages = 5 } = defineProps<Props>();

const model = defineModel<number>({ default: 1 });

const firstPage = computed(() => 1);
const lastPage = computed(() => Math.ceil(totalItems / perPage));

const maxVisibleGap = computed(() => Math.floor(maxVisiblePages / 2));

const middlePages = computed(() => {
    const result: number[] = [];

    if (lastPage.value <= 2) {
        return result
    }

    const leftEdge = firstPage.value + 1;
    const rightEdge = lastPage.value - 1;

    let firstMiddlePage = Math.max(model.value - maxVisibleGap.value, leftEdge);
    let lastMiddlePage = Math.min(model.value + maxVisibleGap.value, rightEdge);
    const extraPagesCount = maxVisiblePages - (lastMiddlePage - firstMiddlePage + 1);

    // We need to add pages to the one of sides
    if (extraPagesCount > 0) {
        // It's start of possible range
        if (firstMiddlePage === leftEdge) {
            lastMiddlePage += extraPagesCount;
        } else {
            firstMiddlePage -= extraPagesCount;
        }
    }

    for(let i = firstMiddlePage; i <= lastMiddlePage; i++) {
        result.push(i);
    }

    // Filter impossible pages
    return result.filter((pageIndex) => pageIndex > firstPage.value && pageIndex < lastPage.value);
});

const needLeftDots = computed(() => {
    const firstMiddlePage = middlePages.value[0];
    return middlePages.value.length && firstMiddlePage > firstPage.value + 1;
});

const needRightDots = computed(() => {
    const lastMiddlePage = middlePages.value[middlePages.value.length - 1];
    return middlePages.value.length && lastMiddlePage < lastPage.value - 1;
});

function goToPage(index: number) {
    const sanitizedIndex = Math.min(Math.max(index, 0), lastPage.value);
    model.value = sanitizedIndex;
}
</script>

<template>
    <div class="base-pagination">
        <button
            :disabled="model === firstPage"
            class="base-pagination__button"
            @click="goToPage(model - 1)"
        >
            <IconChevron class="base-pagination__arrow base-pagination__arrow--prev" />
        </button>
        <button
            class="base-pagination__button"
            :class="{'base-pagination__button--active': model === firstPage}"
            @click="goToPage(firstPage)"
        >
            {{ firstPage }}
        </button>
        <button v-if="needLeftDots" class="base-pagination__button base-pagination__button--dots">
            <span class="base-pagination__dot"></span>
        </button>
        <button
            v-for="page in middlePages"
            :key="page"
            class="base-pagination__button"
            :class="{'base-pagination__button--active': model === page}"
            @click="goToPage(page)"
        >
            {{ page }}
        </button>
        <button v-if="needRightDots" class="base-pagination__button base-pagination__button--dots">
            <span class="base-pagination__dot"></span>
        </button>
        <button
            v-if="lastPage !== firstPage"
            class="base-pagination__button"
            :class="{'base-pagination__button--active': model === lastPage}"
            @click="goToPage(lastPage)"
        >
            {{ lastPage }}
        </button>
        <button
            :disabled="model === lastPage"
            class="base-pagination__button"
            @click="goToPage(model + 1)"
        >
            <IconChevron class="base-pagination__arrow base-pagination__arrow--next" />
        </button>
    </div>
</template>

<style lang="scss" scoped>
.base-pagination {
    display: flex;
    gap: 8px;

    &__button {
        width: 32px;
        height: 32px;
        padding: 0;

        text-align: center;
        background-color: #FFFFFF;
        border: 1px solid var(--color-input-border);
        border-radius: 4px;
        cursor: pointer;
        transition: all .3s ease;

        &:hover {
            box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
        }

        &:disabled {
            pointer-events: none;
            border: 1px solid var(--color-light-01-40);

            .base-pagination__arrow {
                color: var(--color-input-border);
            }
        }

        &--active {
            border-color: var(--color-dark);
        }

        &--dots {
            pointer-events: none;
            border: none;
        }
    }

    &__arrow {
        color: var(--color-dark-01);
        width: 14px;

        &--prev {
            transform: rotate(90deg);
        }
        &--next {
            transform: rotate(-90deg);
        }
    }

    &__dot {
        position: relative;
        display: inline-block;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background-color: #000000;
        opacity: .25;
        
        &::before, &::after {
            content: "";
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background-color: #000000;
        }

        &::before {
            left: -8px;
        }

        &::after {
            right: -8px;
        }
    }
}
</style>
