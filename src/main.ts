import { createApp } from 'vue';
import { createPinia } from 'pinia';

import { router } from '@/app/router';
import App from '@/app/ui/App.vue';

import { registerGlobalComponents } from '@/app/plugins/global-components';

import '@/assets/styles/main.scss';

const pinia = createPinia();
const app = createApp(App)
  .use(router)
  .use(pinia);

registerGlobalComponents(app);

app.mount('#app');
