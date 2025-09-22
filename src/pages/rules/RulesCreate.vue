<script setup lang="ts">
import { useRouter } from 'vue-router';

import PageLayoutDefault from '@/app/ui/PageLayoutDefault.vue';

import { type RuleFormData } from '@/entities/rule';
import { useCreateRule } from '@/features/rules/create';
import { RuleForm } from '@/widgets/rule-form';

const router = useRouter();

const { isLoading, createRule } = useCreateRule();

async function onSubmitForm(formData: RuleFormData) {
  try {
    await createRule(formData);

    router.push('/rules');
  } catch (err) {
    console.error('Error creating rule:', err);
  }
}
</script>

<template>
  <PageLayoutDefault title="Create rule">
    <article class="rules-create-page">
      <RuleForm
        :is-loading="isLoading"
        @cancel="router.back()"
        @submit="onSubmitForm"
      />
    </article>
  </PageLayoutDefault>
</template>
