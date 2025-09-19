import { type App } from 'vue';

export function registerGlobalComponents(app: App) {
  const modules = import.meta.glob('@/shared/ui/**/Base*.vue', { eager: true });

  for (const path in modules) {
    // @ts-ignore - import.meta.glob has unknown type
    const component = modules[path].default;
    if (!component) continue;

    const name = path.split('/').pop()?.replace('.vue', '');
    if (name) {
      app.component(name, component);
    }
  }
}
