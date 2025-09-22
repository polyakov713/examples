import { ConditionOperator, ConditionValueControl } from '@/entities/condition';

import { ConditionSubject } from '../condition-subject';
import { ConditionSubjectCode } from '../types';

class CountryConditionSubject extends ConditionSubject {
    constructor() {
        super({
            value: 'extract("user_country")',
            title: 'Country',
            operators: [
                ConditionOperator.Equals,
                ConditionOperator.NotEquals,
                ConditionOperator.In,
                ConditionOperator.NotIn,
            ],
        });
    }

    code: ConditionSubjectCode = ConditionSubjectCode.COUNTRY;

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

export default new CountryConditionSubject();
