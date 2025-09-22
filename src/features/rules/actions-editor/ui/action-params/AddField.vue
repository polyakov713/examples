<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useDebounceFn } from '@vueuse/core';

interface AddFieldsParams {
    field: string
    value: string
}

interface Props {
    params: AddFieldsParams | null
}

const { params } = defineProps<Props>();

const emit = defineEmits<{
    'change': [value: AddFieldsParams]
}>();

const fieldLocal = ref(params?.field || '');
const valueLocal = ref(params?.value || '');

const paramsLocal = computed(() => ({
    field: fieldLocal.value,
    value: valueLocal.value,
}));

const emitChange = useDebounceFn((value: AddFieldsParams) => {
    emit('change', value);
}, 200);

watch(paramsLocal, (value) => {
    emitChange(value);
}, { deep: true });
</script>

<template>
    <div class="add-fields">
        <BaseInput
            v-model="fieldLocal"
            placeholder="Field"
        />
        <BaseInput
            v-model="valueLocal"
            placeholder="Value"
        />
    </div>
</template>

<style lang="scss" scoped>
.add-fields {
    display: flex;
    align-items: flex-start;
    column-gap: 12px;
}
</style>
