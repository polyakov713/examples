import { ConditionOperator, ConditionValueControl } from '@/entities/condition';

import { ConditionSubject } from '../condition-subject';
import { ConditionSubjectCode } from '../types';

class CurrencyConditionSubject extends ConditionSubject {
    constructor() {
        super({
            value: 'extract("currency")',
            title: 'Currency',
            operators: [
                ConditionOperator.Equals,
                ConditionOperator.NotEquals,
                ConditionOperator.In,
                ConditionOperator.NotIn,
                ConditionOperator.IsNull,
                ConditionOperator.IsNotNull,
            ],
        });
    }

    code: ConditionSubjectCode = ConditionSubjectCode.CURRENCY;

    getValueControl() {
        return ConditionValueControl.SELECT;
    }

    getValueControlProps(operator: ConditionOperator) {
        return {
            multiple: Boolean(operator && [ConditionOperator.In, ConditionOperator.NotIn].includes(operator)),
            withSearch: true,
        }
    }
}

export default new CurrencyConditionSubject();
