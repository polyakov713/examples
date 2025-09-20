declare module 'vue' {
  export interface GlobalComponents {
    BaseButton: typeof import('@/shared/ui/button').BaseButton;
    BaseIcon: typeof import('@/shared/ui/icon').BaseIcon;
    BaseInput: typeof import('@/shared/ui/input').BaseInput;
    BaseSelect: typeof import('@/shared/ui/select').BaseSelect;
  }
}

export {};
