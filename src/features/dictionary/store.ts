import { ref } from 'vue';
import { defineStore } from 'pinia';

import { type KeyValue } from '@/shared/types/common';

export const useDictionaryStore = defineStore('dictionary', () => {
  const countries = ref<KeyValue[]>([
    { key: 'US', value: 'United States' },
    { key: 'CA', value: 'Canada' },
    { key: 'GB', value: 'United Kingdom' },
    { key: 'FR', value: 'France' },
    { key: 'DE', value: 'Germany' },
  ]);
  const currencies = ref<KeyValue[]>([
    { key: 'USD', value: 'US Dollar' },
    { key: 'CAD', value: 'Canadian Dollar' },
    { key: 'GBP', value: 'British Pound' },
    { key: 'EUR', value: 'Euro' },
  ]);
  const isLoading = ref(false);

  async function fetchDictionary() {
    console.log('fetchDictionary');
  }

  return {
    isLoading,
    countries,
    currencies,
    fetchDictionary,
  };
});
