import { memo, useState } from 'react';

import { ProFormSelect, ProFormText, StepsForm } from '@ant-design/pro-components';
import { RuleObject } from 'antd/es/form';
import { CONTRACT_VALUES } from 'const/constants';
import { ISignUpFormStepOne } from 'types';
import { validateAddress, validateInn, validationRules } from 'utils/validationRules';

import '../styles.css';

export const SignUpFormStepOne: React.FC<ISignUpFormStepOne> = memo((props) => {
    const [lastInnValue, setLastInnValue] = useState<string | null>(null);

    return (
        <StepsForm.StepForm
            name="step1"
            title="Данные о компании"
            className="SignUpForm__stepForm"
            scrollToFirstError
        >
            <ProFormSelect
                label={<p className="SignUpForm__subtitle">Тип компании</p>}
                name="type"
                rules={[validationRules.required]}
                options={props.typeValues}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
                onChange={props.handleTypeChange}
            />
            <ProFormSelect
                label={
                    <p className="SignUpForm__subtitle">
                        У вас уже есть действующий договор поставки с торговой сетью
                        Самбери/Раз-Два/Близкий
                    </p>
                }
                name="contract"
                options={CONTRACT_VALUES}
                onChange={(value: number) => {
                    props.checkContact(value);
                }}
                rules={[validationRules.required]}
                validateStatus={props.contactErrorInfo.visible ? 'error' : ''}
                help={props.contactErrorInfo.message}
                params={undefined}
                debounceTime={undefined}
                request={undefined}
                valueEnum={undefined}
            />
            <ProFormText
                label={<p className="SignUpForm__subtitle">ИНН</p>}
                name="inn"
                rules={[
                    validationRules.required,
                    {
                        validator: (_: RuleObject, value: string) => {
                            if (!value || value === lastInnValue) {
                                return Promise.resolve();
                            }
                            props.debouncedInnSearch.cancel(); // отменяем отложенный вызов дебаунс
                            setLastInnValue(value); // сохраняем текущее значение ИНН
                            return validateInn(value, props.debouncedInnSearch);
                        },
                    },
                ]}
            />
            <ProFormText
                label={<p className="SignUpForm__subtitle">Наименование компании</p>}
                name="name"
                rules={[validationRules.required]}
            />
            <ProFormText
                label={<p className="SignUpForm__subtitle">Адрес компании</p>}
                name="address"
                rules={[validationRules.required, { validator: validateAddress }]}
            />
        </StepsForm.StepForm>
    );
});
