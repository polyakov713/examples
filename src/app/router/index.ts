import { createWebHistory, createRouter } from 'vue-router';

import HomePage from '@/pages/HomePage.vue';
import BrandsPage from '@/pages/BrandsPage.vue';
import RulesRoot from '@/pages/rules/RulesRoot.vue';

const routes = [
  { path: '/', component: HomePage },
  { path: '/brands', component: BrandsPage },
  {
    path: '/rules',
    component: RulesRoot,
    children: [
      { path: '', component: () => import('@/pages/rules/RulesList.vue') },
    ]
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
