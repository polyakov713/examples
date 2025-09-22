<script setup lang="ts">
const model = defineModel<boolean>({ default: false });
</script>

<template>
    <label class="base-toggle">
        <input
            v-model="model"
            type="checkbox"
            class="base-toggle__input"
        />
        <div class="base-toggle__body">
            <BaseIcon name="Check" class="base-toggle__icon base-toggle__icon--on" />
            <BaseIcon name="Close" class="base-toggle__icon base-toggle__icon--off" />
        </div>
        <span class="base-toggle__label">
            <slot />
        </span>
    </label>
</template>

<style lang="scss" scoped>
.base-toggle {
    --circle-size: 18px;

    display: inline-flex;
    align-items: center;
    column-gap: 4px;

    position: relative;
    cursor: pointer;
    user-select: none;

    &__input {
        position: absolute;
        height: 0;
        width: 0;
        opacity: 0;
        cursor: pointer;

        &:checked {
            & ~ .base-toggle__body {
                background-color: var(--color-dark);

                .base-toggle__icon--on {
                    opacity: 1;
                }
                .base-toggle__icon--off {
                    opacity: 0;
                }

                &::before {
                    left: calc(100% - var(--circle-size) - 2px);
                }
            }

        }
    }

    &__body {
        flex-shrink: 0;
        position: relative;
        width: 44px;
        height: 22px;

        font-size: 12px;
        color: #fff;
        text-transform: uppercase;

        background-color: var(--color-dark-01-40);
        border-radius: 11px;

        overflow: hidden;

        &::before {
            content: "";
            position: absolute;
            z-index: 2;
            top: 2px;
            left: 2px;

            width: var(--circle-size);
            height: var(--circle-size);
            border-radius: 50%;
            background-color: #fff;

            transition: all .2s ease;
        }
    }

    &__icon {
        position: absolute;
        z-index: 1;
        top: 50%;
        transform: translateY(-50%);
        transition: all .2s ease;

        &--on {
            left: 4px;
            opacity: 0;
        }
        &--off {
            right: 4px;
        }
    }
}
</style>
