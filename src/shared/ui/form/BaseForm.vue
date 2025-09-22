<script setup lang="ts">
interface Props {
  disabled?: boolean
  alignFooter?: 'left' | 'fields'
}

const { alignFooter = 'fields' } = defineProps<Props>();

defineEmits(['submit', 'cancel']);
</script>

<template>
  <form class="base-form" @submit.prevent="$emit('submit')">
    <slot />
    <footer
      class="base-form__footer"
      :class="`base-form__footer--align--${alignFooter}`"
    >
      <slot name="footer">
        <div class="base-form__buttons">
          <BaseButton
            native-type="submit"
            :disabled="disabled"
            class="base-form__submit"
          >
            Confirm
          </BaseButton>
          <BaseButton
            type="secondary"
            :disabled="disabled"
            @click="$emit('cancel')"
          >
            Cancel
          </BaseButton>
        </div>
      </slot>
    </footer>
  </form>
</template>

<style lang="scss" scoped>
.base-form {
  &__footer {
    margin-top: 20px;

    &--align {
      &--fields {
        padding-left: 224px;
      }
    }
  }

  &__buttons {
    display: flex;
    align-items: center;
    column-gap: 20px;
  }

  &__submit {
    width: 190px;
  }
}
</style>
