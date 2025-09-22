import { ref } from 'vue';
import { useMutation } from '@vue/apollo-composable';

import {
  CREATE_RULE_MUTATION,
} from '@/entities/rule';

export function useCreateRule() {
  const data = ref(null);

  const { mutate, loading, error } = useMutation(CREATE_RULE_MUTATION);

  async function createRule(formData: any) {
    console.log('createRule: formData', formData);
    try {
      const response = await mutate({ input: formData });

      data.value = response?.data?.createFilterRule || null;
    } catch (err) {
      console.error('createRule:', err);
      throw err;
    }
  }

  return {
    data,
    isLoading: loading,
    error,
    createRule,
  };
}
