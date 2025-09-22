export enum ConditionOperator {
  Equals = 'EQUALS',
  GreaterThan = 'GREATER_THAN',
  GreaterThanOrEquals = 'GREATER_THAN_OR_EQUALS',
  In = 'IN',
  IsNotNull = 'IS_NOT_NULL',
  IsNull = 'IS_NULL',
  LessThan = 'LESS_THAN',
  LessThanOrEquals = 'LESS_THAN_OR_EQUALS',
  Like = 'LIKE',
  NotEquals = 'NOT_EQUALS',
  NotIn = 'NOT_IN'
}

export enum ConditionValueControl {
  SELECT = 'select',
  TEXT = 'text',
}

export interface Condition {
  identifier: string
  subject: string | null
  operator: ConditionOperator
  value: string | number | string[]
}
