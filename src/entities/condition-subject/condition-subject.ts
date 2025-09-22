import { ConditionOperator, ConditionValueControl } from '@/entities/condition';
import { ConditionSubjectCode } from './types';

interface ConditionSubjectInterface {
  value: string;
  title: string;
  operators: ConditionOperator[];
}

export abstract class ConditionSubject {
  abstract code: ConditionSubjectCode;
  value: string;
  title: string;
  operators: ConditionOperator[];

  abstract getValueControl(): ConditionValueControl;

  constructor({ value, title, operators }: ConditionSubjectInterface) {
    this.value = value;
    this.title = title;
    this.operators = operators;
  }
}
