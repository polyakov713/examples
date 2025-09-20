export type SelectOptionValue = number | string | null

export interface SelectOption {
  value: SelectOptionValue
  text: string
}

export type SelectOptionPrepared = SelectOption & {
  isSelected: boolean
}
