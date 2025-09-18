<script setup lang="ts">
import IconBurger from '@/assets/icons/IconBurger.vue';

defineEmits(['click-burger']);
</script>

<template>
  <header class="main-header">
    <div class="main-header__left">
      <button class="main-header__nav-btn" @click="$emit('click-burger')">
        <IconBurger />
      </button>
    </div>
    <div class="main-header__right">
    </div>
  </header>
</template>

<style lang="scss" scoped>
.main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  height: var(--header-height);
  padding: 0 20px;
  background-color: #FFFFFF;

  &__nav-btn {
    width: 44px;
    height: 44px;
    background-color: var(--color-light-01-60);
    border-radius: 8px;
    border: none;
    cursor: pointer;

    svg {
      display: block;
      margin: 0 auto;
    }
  }

  &__user-menu {
    display: flex;
    align-items: center;
    column-gap: 8px;
  }
}
</style>
