<script setup lang="ts">
import { useRoute } from 'vue-router';

interface Props {
    title?: string | null
}

defineProps<Props>();

const route = useRoute();
</script>

<template>
  <div class="page-layout-default">
    <header class="page-layout-default__header">
      <div class="page-layout-default__header-left">
        <h1 class="page-layout-default__title">
          {{ title || route.name }}
        </h1>
      </div>
      <div class="page-layout-default__header-right">
        <slot name="header-right" />
      </div>
    </header>
    <div class="page-layout-default__content">
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.page-layout-default {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: 16px 20px 0;

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  &__title {
    font-size: 20px;
    line-height: 28px;
    font-weight: 600;
  }

  &__content {
    margin-bottom: 20px;
    flex-grow: 1;
  }
}
</style>
