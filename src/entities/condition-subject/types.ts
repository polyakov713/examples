import { ConditionOperator } from '@/entities/condition';

export enum ConditionSubjectCode {
  COUNTRY = 'country',
  CURRENCY = 'currency',
  DEPOSIT_COUNT = 'deposit_count',
  USER_ID = 'user_id',
}

export interface WithValueControlProps {
  getValueControlProps(operator: ConditionOperator): any;
}
