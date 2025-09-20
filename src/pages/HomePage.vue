<script setup lang="ts">
import { ref } from 'vue';

import PageLayoutDefault from '@/app/ui/PageLayoutDefault.vue';

const inputValue = ref('');
const inputMultValue = ref([]);

const selectValue = ref(null);
const selectOptions = [
  { text: 'Option 1', value: 'option1' },
  { text: 'Option 2', value: 'option2' },
  { text: 'Option 3', value: 'option3' },
];
</script>

<template>
  <PageLayoutDefault title="Home">
    <article class="home-page">
      <section class="home-page__section">
        <h3 class="home-page__subtitle">
          Buttons
        </h3>
        <div class="home-page__row">
          <p>Type</p>
          <BaseButton>
            Confirm
          </BaseButton>
          <BaseButton type="secondary">
            Cancel
          </BaseButton>
        </div>
        <div class="home-page__row">
          <p>Size</p>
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
          <p>Color</p>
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
          <p>Other</p>
          <BaseButton disabled>
            Disabled
          </BaseButton>
          <BaseButton rounded>
            Rounded
          </BaseButton>
        </div>
      </section>
      <section class="home-page__section">
        <h3 class="home-page__subtitle">
          Inputs
        </h3>
        <div class="home-page__row">
          <BaseInput
            v-model="inputValue"
            placeholder="Type something..."
            clearable
          />
          <BaseInput
            v-model="inputMultValue"
            placeholder="Type values"
            multiple
            clearable
          />
          <BaseInput
            v-model="inputValue"
            placeholder="Type something..."
            disabled
          />
        </div>
      </section>
      <section class="home-page__section">
        <h3 class="home-page__subtitle">
          Selects
        </h3>
        <div class="home-page__row">
          <BaseSelect
            v-model="selectValue"
            :options="selectOptions"
          />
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
