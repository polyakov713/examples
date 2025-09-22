<script setup lang="ts">
import PageLayoutDefault from '@/app/ui/PageLayoutDefault.vue';
</script>

<template>
  <PageLayoutDefault title="Rules list">
    <template #header-right>
      <BaseButton
        @click="$router.push({ path: '/rules/create' })"
      >
        <BaseIcon name="Screw" />
        <span>New Rule</span>
      </BaseButton>
    </template>
    <article class="rules-list-page">
    </article>
  </PageLayoutDefault>
</template>
