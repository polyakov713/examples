import { nanoid } from 'nanoid';
import * as yup from 'yup';

import { type Condition, ConditionOperator } from '@/entities/condition';

import {
  type ConditionsGroup,
  GroupCombinator,
  type RuleAction,
  RuleActionName,
} from '../types';

export function createEmptyConditionGroup(): ConditionsGroup {
  return {
    identifier: nanoid(),
    combinator: GroupCombinator.AND,
    groups: [],
    items: [],
  };
}

export function createEmptyCondition(): Condition {
  return {
    identifier: nanoid(),
    subject: null,
    operator: ConditionOperator.Equals,
    value: '',
  };
}

export function createEmptyAction(): RuleAction {
  return {
    name: null,
    data: [],
  };
}

const ConditionItemSchema: yup.Schema<Condition> = yup.object({
  identifier: yup.string().required(),
  subject: yup.string().required('Subject is required'),
  operator: yup.mixed<ConditionOperator>().oneOf(Object.values(ConditionOperator)).required('Operator is required'),
  value: yup.mixed<Condition["value"]>()
    .test('is-valid-value', 'Incorrect type of value', (val) => 
      typeof val === 'string' || 
      typeof val === 'number' || 
      Array.isArray(val)
    )
    .required('Value is required'),
});

const ConditionGroupSchema: yup.Lazy<ConditionsGroup> = yup.lazy(() => yup.object({
  identifier: yup.string().required(),
  combinator: yup.mixed<GroupCombinator>().oneOf(Object.values(GroupCombinator)).required(),
  groups: yup.array().of(ConditionGroupSchema),
  items: yup.array().of(ConditionItemSchema).default([]),
}));

const RuleActionSchema: yup.Schema<RuleAction> = yup.object({
  name: yup.mixed<RuleActionName>().oneOf(Object.values(RuleActionName)).required('Action name is required'),
  data: yup.mixed().required('Data is required'),
});

export const ruleSchema = yup.object({
  name: yup.string().required('Name is required'),
  description: yup.string(),
  conditions: yup.array().of(ConditionGroupSchema).default([]),
  actions: yup.array().of(RuleActionSchema).default([]),
}).noUnknown(true);
