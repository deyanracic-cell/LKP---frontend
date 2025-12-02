import { Rule, RuleObject } from 'antd/es/form';
import dayjs from 'dayjs';

import { isValidEmail, validateInnIndividual } from '../validationRules';

export const commonRules: Rule[] = [{ required: true, message: 'Поле обязательно для заполнения' }];

export const passportSeriesRules: Rule[] = [
    {
        required: true,
        message: 'Пожалуйста, введите серию паспорта',
    },
];

export const passportNumberRules: Rule[] = [
    {
        required: true,
        message: 'Пожалуйста, введите номер паспорта',
    },
];

export const innRules: Rule[] = [
    ...commonRules,
    {
        validator(_, value) {
            return validateInnIndividual(value);
        },
    },
];

export const emailRules = [
    ...commonRules,
    {
        validator(_: RuleObject, value?: string) {
            return !value || isValidEmail(value)
                ? Promise.resolve()
                : Promise.reject(new Error('Введите корректный email'));
        },
    },
];

export const minAgeDate = dayjs().add(-14, 'year');
// если текущий день и месяц не существуют в предыдущем году, отрегулируем на последний день предыдущего месяца
export const adjustedMinAgeDate = minAgeDate.date(
    minAgeDate.date() > dayjs(minAgeDate).daysInMonth()
        ? dayjs(minAgeDate).daysInMonth()
        : minAgeDate.date(),
);
