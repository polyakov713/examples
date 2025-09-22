import { type Condition } from '@/entities/condition';

export enum GroupCombinator {
  AND = 'AND',
  OR = 'OR'
}

export interface ConditionsGroup {
  identifier: string
  combinator: GroupCombinator
  items?: Condition[]
  groups?: ConditionsGroup[]
}

export enum RuleActionName {
  HIDE = 'hide',
  ADD_FIELD = 'add_field',
  FILTER_FIELDS = 'filter_fields',
  FILTER_FIELDS_BY_VALUE = 'filter_fields_by_value',
}

export interface RuleAction {
  name: RuleActionName | null
  data: any | any[]
}

export interface RuleFormData {
  name: string
  description?: string | null
  conditions: ConditionsGroup[]
  actions: RuleAction[]
}

export interface ConditionErrors {
  subject?: string
  operator?: string
  value?: string
}

export interface ConditionGroupErrors {
  items?: ConditionErrors[]
  groups?: ConditionGroupErrors[]
}

export interface RuleActionErrors {
  name?: string
  data?: string
}
