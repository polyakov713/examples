import { createApp } from 'vue';

import { router } from '@/app/router';
import App from '@/app/ui/App.vue';

import { registerGlobalComponents } from '@/app/plugins/global-components';

import '@/assets/styles/main.scss';

const app = createApp(App)
  .use(router);

registerGlobalComponents(app);

app.mount('#app');
