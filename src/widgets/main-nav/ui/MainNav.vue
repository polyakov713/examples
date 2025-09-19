<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { vOnClickOutside } from '@vueuse/components';

import IconChevron from '@/assets/icons/IconChevron.vue';
import IconRules from '@/assets/icons/IconRules.vue';
import IconBrands from '@/assets/icons/IconBrands.vue';

interface NavConfigItem {
  name: string
  link?: string
  icon?: any
  children?: NavConfigItem[]
}

interface Props {
  isMinimized?: boolean
}

const { isMinimized } = defineProps<Props>();

const route = useRoute();

const mainNavConfig: NavConfigItem[] = [
  {
    name: 'Rules',
    icon: IconRules,
    children: [
      { name: 'Rules', link: '/rules' },
    ],
  },
  { name: 'Brands', link: '/brands', icon: IconBrands },
];

const hoveredItem = ref<string | null>(null);

const activeGroup = computed(() => mainNavConfig.find((item) => {
  const groupLinks = item.children?.map((child) => child.link) || [];
  return !isMinimized && route.matched.some((route) => groupLinks.includes(route.path));
}));

const expandedGroups = ref(new Set<string>());

watch(activeGroup, (value) => {
  if (value) {
    expandedGroups.value.add(value.name);
  }
}, { immediate: true });

function toggleGroup(groupName: string, forcedState?: boolean) {
  if (forcedState !== undefined) {
    if (forcedState) {
      expandedGroups.value.add(groupName);
    } else {
      expandedGroups.value.delete(groupName);
    }

    return;
  }

  if (expandedGroups.value.has(groupName)) {
    expandedGroups.value.delete(groupName);
  } else {
    expandedGroups.value.add(groupName);
  }
}

function isGroupExpanded(groupName: string) {
  return expandedGroups.value.has(groupName);
}

function onClickSublink() {
  if (isMinimized) {
    expandedGroups.value.clear();
  }
}

function isActiveTooltip(itemName: string) {
  return isMinimized && itemName === hoveredItem.value && !isGroupExpanded(itemName);
}

function onClickOutsideGroup(groupName: string) {
  if (isMinimized) {
    toggleGroup(groupName, false);
  }
}
</script>

<template>
  <nav
    class="main-nav"
    :class="{ 'main-nav--is-minimized': isMinimized }"
  >
    <ul class="main-nav__list">
      <li
        v-for="item in mainNavConfig"
        :key="item.name"
        class="main-nav__list-item"
        @mouseover="hoveredItem = item.name"
        @mouseleave="hoveredItem = null"
      >
        <div
          v-if="item.children"
          v-on-click-outside="() => onClickOutsideGroup(item.name)"
          class="main-nav__group"
          :class="{
            'main-nav__group--active': item.name === activeGroup?.name,
            'main-nav__group--expanded': isGroupExpanded(item.name),
          }"
        >
          <a
            href="#"
            class="group-title"
            @click.prevent.stop="toggleGroup(item.name)"
          >
            <div class="group-title__left">
              <component v-if="item.icon" :is="item.icon" />
              <span class="group-title__text">{{ item.name }}</span>
            </div>
            <div class="group-title__right">
              <IconChevron class="group-title__arrow" />
            </div>
          </a>
          <ul
            v-show="isGroupExpanded(item.name)"
            class="main-nav__sublist"
          >
            <li v-for="child in item.children" :key="child.name">
              <RouterLink
                :to="child.link || '#'"
                active-class="main-nav__sublink--active"
                exact-active-class="main-nav__sublink--exact-active"
                class="main-nav__sublink"
                @click="onClickSublink"
              >
                <span class="main-nav__sublink-text">{{ child.name }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>
        <RouterLink
          v-else
          :to="item.link || '#'"
          active-class="main-nav__link--active"
          exact-active-class="main-nav__link--exact-active"
          class="main-nav__link"
        >
          <component v-if="item.icon" :is="item.icon" />
          <span class="main-nav__link-text">{{ item.name }}</span>
        </RouterLink>
        <Transition name="fade">
          <span v-show="isActiveTooltip(item.name)" class="main-nav__list-item-tooltip">
            {{ item.name }}
          </span>
        </Transition>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
.main-nav {
  &__list-item {
    position: relative;
  }

  &__group {
    position: relative;

    &--active {
      .group-title {
        background-color: var(--color-dark-01-80) !important;
        color: var(--color-green) !important;
      }
    }

    &--expanded {
      .group-title {
        &__arrow {
          transform: rotate(0deg);
        }
      }
    }
  }

  &__link {
    display: flex;
    align-items: center;
    column-gap: 8px;
    padding: 12px 16px;
    border-radius: 4px;
    cursor: pointer;
    transition: all .2s ease;
    user-select: none;

    &:hover:not(&--active) {
      background-color: var(--color-dark-01-60);
      color: #FFF;
    }

    &--active {
      background-color: var(--color-dark-01-80);
      color: var(--color-green);
    }
  }

  &__sublist {
    padding-left: 16px;
  }

  &__sublink {
    display: block;
    padding: 12px 16px;
    color: var(--color-subtext);
    user-select: none;

    &:hover:not(&--active) {
      color: #FFF;
    }

    &--active {
      color: var(--color-green);

      .main-nav__sublink-text::before {
        background-color: var(--color-green);
      }
    }
  }

  &__sublink-text {
    display: flex;
    align-items: center;
    column-gap: 8px;

    &::before {
      content: "";
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background-color: var(--color-subtext);
    }
  }

  &__list-item-tooltip {
    position: absolute;
    left: calc(100% + var(--aside-padding) + 4px);
    top: 50%;
    transform: translateY(-50%);

    min-width: 160px;
    padding: 12px 20px;
    background-color: rgba(30, 30, 30, 0.7);
    border-radius: 4px;
  }

    &--is-minimized {
        .main-nav__list-item {
            &:not(:last-child) {
                margin-bottom: 20px;
            }
        }

        .main-nav__link, .group-title {
            margin: 0 auto;
            padding: 0;
            width: 38px;
            height: 38px;
            justify-content: center;
        }

        .main-nav__link-text, .group-title__text, .group-title__right {
            display: none;
        }

        .main-nav__sublist {
            position: absolute;
            left: calc(100% + var(--aside-padding));
            top: 0;
            min-width: 160px;
            padding: 4px;

            background-color: #FFF;
            border: 1px solid #E8E8E8;
            border-radius: 4px;
            box-shadow: 0px 4px 4px 0px #00000040;
        }

        .main-nav__sublink {
            &:hover:not(&--active) {
                background-color: rgba(233, 240, 255, 0.5);
                color: var(--color-dark);
            }

            &--active {
                background-color: var(--color-blue-10);
                color: var(--color-dark);
                font-weight: 700;
            }
        }

        .main-nav__sublink-text::before {
            display: none;
        }
    }
}

.group-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  column-gap: 8px;
  padding: 12px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: all .2s ease;
  user-select: none;

  &__left {
    display: flex;
    align-items: center;
    column-gap: 8px;
  }

  &__arrow {
    width: 10px;
    transform: rotate(-90deg);
    transition: all .2s ease;
  }

  &:hover {
    background-color: var(--color-dark-01-60);
    color: #FFF;
  }
}
</style>
