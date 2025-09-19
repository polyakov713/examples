<script setup>
import { ref } from 'vue';
import { MainHeader } from '@/widgets/main-header';
import { MainNav } from '@/widgets/main-nav';


const isSidebarMinimized = ref(false);
</script>

<template>
  <div
    class="default-layout"
    :class="{ 'default-layout--aside-minimized': isSidebarMinimized }"
  >
    <aside class="default-layout__aside">
      <RouterLink to="/" class="default-layout__logo-wrapper">
        <strong class="default-layout__logo"> {{ isSidebarMinimized ? 'L' : 'Logo' }}</strong>
      </RouterLink>
      <MainNav :is-minimized="isSidebarMinimized" />
    </aside>
    <div class="default-layout__right-side">
      <MainHeader
        class="default-layout__header"
        @click-burger="isSidebarMinimized = !isSidebarMinimized"
      />
      <main class="default-layout__main">
        <slot />
      </main>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.default-layout {
  --aside-padding: 10px;
  width: 100%;
  min-height: 100vh;

  &__aside {
    position: fixed;
    z-index: 2;
    top: 0;
    left: 0;
    width: var(--sidebar-width-full);
    height: 100vh;
    padding: var(--aside-padding);

    background-color: var(--color-dark);
    color: var(--text-white);
    transition: all 0.15s;
  }

  &__logo-wrapper {
    display: flex;
    align-items: center;
    height: 64px;
    padding: 8px;
    margin-bottom: 64px;

    &:hover {
      color: inherit;
    }
  }

  &__logo {
    height: 26px;
    font-size: 28px;
  }

  &__right-side {
    display: flex;
    flex-direction: column;
    height: 100vh;
    margin-left: var(--sidebar-width-full);
    transition: all 0.15s;
  }

  &__main {
    flex-grow: 1;
  }

  &--aside-minimized {
    .default-layout__aside {
      width: var(--sidebar-width-minimized);
    }

    .default-layout__logo-wrapper {
      justify-content: center;
    }

    .default-layout__logo {
      height: 24px;
    }

    .default-layout__right-side {
      margin-left: var(--sidebar-width-minimized);
    }
  }
}
</style>
