import { createApp } from 'vue';

import { router } from '@/app/router';
import App from '@/app/ui/App.vue';

import '@/assets/styles/main.scss';

createApp(App)
  .use(router)
  .mount('#app');
