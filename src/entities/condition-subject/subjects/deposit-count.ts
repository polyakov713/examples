import { ConditionOperator, ConditionValueControl } from '@/entities/condition';

import { ConditionSubject } from '../condition-subject';
import { ConditionSubjectCode } from '../types';

class DepositCountConditionSubject extends ConditionSubject {
    constructor() {
        super({
            value: 'extract("success_deposits_count")',
            title: 'Deposit count',
            operators: [
                ConditionOperator.Equals,
                ConditionOperator.NotEquals,
                ConditionOperator.GreaterThan,
                ConditionOperator.GreaterThanOrEquals,
                ConditionOperator.LessThan,
                ConditionOperator.LessThanOrEquals,
            ],
        });
    }

    code: ConditionSubjectCode = ConditionSubjectCode.DEPOSIT_COUNT;

    getValueControl() {
        return ConditionValueControl.TEXT;
    }
}

export default new DepositCountConditionSubject();
