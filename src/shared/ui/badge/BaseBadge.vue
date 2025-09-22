<script setup lang="ts">
import { computed } from 'vue';

import type { BadgeColor } from './types';

interface Props {
    color?: BadgeColor
    block?: boolean
}

const {
    color = 'green',
    block,
} = defineProps<Props>();

const classes = computed(() => {
    const result = [
        `base-badge--color--${color}`,
    ];

    if (block) {
        result.push('base-badge--block');
    }

    return result;
});
</script>

<template>
    <span
        class="base-badge"
        :class="classes"
    >
        <slot />
    </span>
</template>

<style lang="scss" scoped>
.base-badge {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    padding: 0 6px;
    height: 22px;

    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;

    border-radius: 6px;

    &--color {
        &--green {
            background-color: var(--color-green-80);
            color: #FFFFFF;
        }
        &--red {
            background-color: var(--color-red-80);
            color: #FFFFFF;
        }
        &--gray {
            background-color: var(--color-dark-01-20);
            color: var(--color-dark-01-40);
        }
    }

    &--block {
        width: 100%;
    }
}
</style>
