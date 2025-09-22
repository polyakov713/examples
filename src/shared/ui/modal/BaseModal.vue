<script setup lang="ts">
import IconClose from '@/assets/icons/IconClose.vue';

interface Props {
    isActive: boolean
    title: string
}

defineProps<Props>();

const emit = defineEmits(['close']);

function closeModal() {
    emit('close');
}
</script>

<template>
    <div class="base-modal">
        <Transition name="modal" mode="out-in">
            <div v-if="isActive" class="base-modal__overlay" @click="closeModal">
                <div class="base-modal__centerer">
                    <div class="base-modal__container" @click.stop>
                        <header class="base-modal__header">
                            <h2 class="base-modal__title">{{ title }}</h2>
                            <button class="base-modal__close-btn" @click="closeModal">
                                <IconClose class="base-modal__close-icon" />
                            </button>
                        </header>
                        <div class="base-modal__body">
                            <slot></slot>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>

<style lang="scss" scoped>
.base-modal {
    position: absolute;
    z-index: 10;
    overflow-y: auto;

    &__overlay {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        overflow-x: hidden;
        overflow-y: auto;

        background-color: rgba(25, 25, 25, .7);
        backdrop-filter: blur(8px);
    }

    &__centerer {
        display: flex;
        justify-content: center;
        align-items: center;

        min-height: 100%;
        padding: 40px;
    }

    &__container {
        position: relative;
        width: 800px;
        padding: 20px;

        background-color: #FFFFFF;
        border-radius: 12px;
    }

    &__header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }

    &__title {
        margin-bottom: 0;
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
    }

    &__close-btn {
        padding: 0 4px;
        border: none;
        background-color: transparent;
        font-size: 24px;
        cursor: pointer;
    }

    &__close-icon {
        width: 16px;
        height: 16px;
    }
}
</style>
