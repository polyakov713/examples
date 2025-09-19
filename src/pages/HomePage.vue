<script setup lang="ts">
import PageLayoutDefault from '@/app/ui/PageLayoutDefault.vue';
</script>

<template>
  <PageLayoutDefault title="Home">
    <article class="home-page">
      <section class="home-page__section">
        <h3 class="home-page__subtitle">
          Buttons
        </h3>
        <div class="home-page__row">
          <BaseButton>
            Confirm
          </BaseButton>
          <BaseButton type="secondary">
            Cancel
          </BaseButton>
        </div>
        <div class="home-page__row">
          <BaseButton size="sm">
            Small
          </BaseButton>
          <BaseButton size="md">
            Medium
          </BaseButton>
          <BaseButton size="lg">
            Large
          </BaseButton>
        </div>
        <div class="home-page__row">
          <BaseButton color="default">
            Default
          </BaseButton>
          <BaseButton color="positive">
            Positive
          </BaseButton>
          <BaseButton color="negative">
            Negative
          </BaseButton>
        </div>
        <div class="home-page__row">
          <BaseButton disabled>
            Disabled
          </BaseButton>
          <BaseButton rounded>
            Rounded
          </BaseButton>
        </div>
      </section>
    </article>
  </PageLayoutDefault>
</template>

<style lang="scss" scoped>
.home-page {
  &__section {
    &:not(:last-child) {
      margin-bottom: 20px;
    }
  }

  &__subtitle {
    font-size: 18px;
    font-weight: 600;
  }

  &__row {
    display: flex;
    gap: 12px;

    &:not(:last-child) {
      margin-bottom: 16px;
    }
  }
}
</style>
