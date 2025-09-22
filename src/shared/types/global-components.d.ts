declare module 'vue' {
  export interface GlobalComponents {
    BaseButton: typeof import('@/shared/ui/button').BaseButton;
    BaseField: typeof import('@/shared/ui/field').BaseField;
    BaseForm: typeof import('@/shared/ui/form').BaseForm;
    BaseFormRow: typeof import('@/shared/ui/form').BaseFormRow;
    BaseIcon: typeof import('@/shared/ui/icon').BaseIcon;
    BaseInput: typeof import('@/shared/ui/input').BaseInput;
    BaseSelect: typeof import('@/shared/ui/select').BaseSelect;
    BaseTabs: typeof import('@/shared/ui/tabs').BaseTabs;
  }
}

export {};
