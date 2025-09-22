import { ConditionOperator, ConditionValueControl } from '@/entities/condition';

import { ConditionSubject } from '../condition-subject';
import { ConditionSubjectCode } from '../types';

class PaymentMethodConditionSubject extends ConditionSubject {
    constructor() {
        super({
            value: 'extract("user").getExternalId()',
            title: 'Customer ID',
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

    code: ConditionSubjectCode = ConditionSubjectCode.USER_ID;

    getValueControl() {
        return ConditionValueControl.TEXT;
    }

    getValueControlProps(operator: ConditionOperator) {
        return {
            multiple: Boolean(operator && [ConditionOperator.In, ConditionOperator.NotIn].includes(operator)),
        }
    }
}

export default new PaymentMethodConditionSubject();
