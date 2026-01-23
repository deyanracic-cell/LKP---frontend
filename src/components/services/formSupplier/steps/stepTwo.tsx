/* eslint-disable */
import { FC, memo, useMemo, useRef, useState } from 'react';

import {
    FormListActionType,
    ProCard,
    ProForm,
    ProFormCheckbox,
    ProFormDependency,
    ProFormGroup,
    ProFormList,
    ProFormSelect,
    ProFormText,
    ProFormTimePicker,
    StepsForm,
} from '@ant-design/pro-components';
import { ISecondStepFormData } from 'api/formSupplier/types';
import { REQUIRED_FIELDS_USER, YesNoValuesTypical } from 'const/constants';
import { openNotification } from 'modules/common';
import { IFormSupplierStepTwoProps } from 'types';
import {
    validateDays,
    validateOnlyRussianLetter,
    validatePhoneNumber,
    validationRules,
} from 'utils/validationRules';

import { BaseButton } from '../../../ui/BaseButton/BaseButton';

import '../styles.css';

export const FormSupplierStepTwo: FC<IFormSupplierStepTwoProps> = memo((props) => {
    const [haveReadAgreement, setHaveReadAgreement] = useState<boolean>(false);
    const listActionRef = useRef<FormListActionType>();
    const transportRcList = useMemo(() => {
        if (!props.citiesTransportSchemeResponse?.data) {
            return [];
        }
        return props.citiesTransportSchemeResponse?.data
            .filter((transport) => transport.isRc)
            .map((item) => `"${item.value}"`);
    }, [props.citiesTransportSchemeResponse?.data]);

    return (
        <StepsForm.StepForm
            className="FormSupplierComponent__step"
            name="step2"
            title="Технические условия сотрудничества"
            disabled={props.disabledForm}
            scrollToFirstError
            dateFormatter="string"
            grid
            initialValues={{
                schemeTable: [{}],
                contactOfProviderTable: [{}],
            }}
            onFinish={async () => {
                if (props.blockingFiled) {
                    return true;
                }
                const success = await props.submitStepRegistration(1, false);
                return success;
            }}
            onValuesChange={(_, allValues: Partial<ISecondStepFormData>) => {
                props.handleChangeCitiesTransportSchemes(allValues);
            }}
        >
            <p className="FormSupplierComponent__subtitle FormSupplierComponent__subtitle_italic FormSupplierComponent__subtitle_fs-16">
                Если ниже будут выбраны типовые условия сотрудничества, вам будет предложено
                заключить типовой договор поставки с возможностью его подписания в ЭДО в течение 3
                рабочих дней. Если условия будут выбраны нетиповые или вы выберите возможность
                составления листа разногласий к договору поставки, то срок согласования может
                составить не менее 10 рабочих дней
            </p>
            <ProCard
                title="Типовая форма договора поставки Покупателя"
                bordered
                headerBordered
                style={{
                    marginBlockEnd: 24,
                    marginBlockStart: 24,
                }}
            >
                <a
                    key="standardAgreement"
                    download
                    target="_blank"
                    rel="noreferrer"
                    href={props.returnStandardFileList()}
                >
                    <BaseButton
                        key="download"
                        text="Скачать"
                        onClick={() => setHaveReadAgreement(true)}
                        type="button"
                        className="StandardAgreement__btn"
                        width={100}
                    />
                </a>
                <div className="StandardAgreement__scoreCheckbox">
                    <ProFormCheckbox
                        name="agreementStandardForm"
                        disabled={!haveReadAgreement}
                        rules={[
                            () => ({
                                validator(_, value) {
                                    if (!value) {
                                        const text =
                                            typeof value === 'undefined'
                                                ? 'Для подтверждения необходимо скачать и ознакомиться с договором'
                                                : 'Пожалуйста, подтвердите ознакомление с договором';
                                        return Promise.reject(new Error(text));
                                    }

                                    return Promise.resolve();
                                },
                            }),
                        ]}
                    >
                        <p className="FormSupplierComponent__subtitle">
                            С условиями типовой формы договора поставки ознакомлен
                        </p>
                    </ProFormCheckbox>
                </div>
                <ProFormGroup size="small">
                    <ProFormSelect
                        disabled={props.blockingFiled}
                        label={
                            <p className="FormSupplierComponent__subtitle">
                                Подтвердить согласие на подписание типовой формы договора поставки
                                Покупателя
                            </p>
                        }
                        colProps={{ md: 18, xl: 12 }}
                        name="signingStandardForm"
                        rules={[validationRules.required]}
                        options={[
                            {
                                value: 1,
                                label: 'Подтверждаю',
                            },
                            {
                                value: 0,
                                label: 'Отказаться',
                            },
                        ]}
                    />
                </ProFormGroup>
            </ProCard>
            <ProCard
                title="Предлагаемая транспортная схема поставок в города присутствия магазинов сети"
                bordered
                headerBordered
            >
                <ProFormList
                    name="schemeTable"
                    min={0}
                    actionRef={listActionRef}
                    creatorButtonProps={
                        props.blockingFiled
                            ? false
                            : {
                                  creatorButtonText: 'Добавить строку',
                              }
                    }
                    deleteIconProps={
                        props.blockingFiled
                            ? false
                            : {
                                  tooltipText: 'Удалить строку',
                              }
                    }
                    copyIconProps={
                        props.blockingFiled
                            ? false
                            : {
                                  tooltipText: 'Копировать строку',
                              }
                    }
                >
                    {(_, index) => {
                        return (
                            <ProFormGroup size="small">
                                <ProFormSelect
                                    disabled={props.blockingFiled}
                                    label={<p className="FormSupplierComponent__subtitle">Куда</p>}
                                    colProps={{ flex: 'auto' }}
                                    name="where"
                                    rules={[validationRules.required]}
                                    options={
                                        props.citiesTransportSchemeResponse?.data
                                            ? props.citiesTransportSchemeResponse?.data?.map(
                                                  (c) => {
                                                      return {
                                                          value: c.id,
                                                          label: c.value,
                                                          key: `${c.id}`,
                                                      };
                                                  },
                                              )
                                            : []
                                    }
                                    placeholder={`${
                                        REQUIRED_FIELDS_USER
                                            ? 'обязательно для заполнения'
                                            : 'не обязательно для заполнения'
                                    }`}
                                    fieldProps={{
                                        onChange: (value) => {
                                            const selected =
                                                props.citiesTransportSchemeResponse?.data?.find(
                                                    (x) => x.id === value,
                                                );

                                            if (!selected?.isRc) return;

                                            listActionRef.current?.add?.({});
                                            openNotification(
                                                'info',
                                                'Внимание',
                                                `Заполните вторую схему поставки (как минимум одна строка не должна содержать ${transportRcList?.join(', ')})`,
                                            );
                                        },
                                    }}
                                />

                                <ProForm.Item
                                    noStyle
                                    shouldUpdate={(prevValues: any, currentValues: any) => {
                                        return (
                                            prevValues?.schemeTable[index]?.way !==
                                                currentValues.schemeTable[index]?.way ||
                                            prevValues.signingStandardForm !==
                                                currentValues.signingStandardForm
                                        );
                                    }}
                                >
                                    {({ getFieldValue }: any) => {
                                        return (
                                            <ProFormSelect
                                                disabled={props.blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Способ отправки грузов
                                                    </p>
                                                }
                                                colProps={{
                                                    flex: 'auto',
                                                }}
                                                name="way"
                                                // избавляемся от onChange, потому что при проставлении ранее сохраненнлй формы, событие не вызывается (политика ant)
                                                // onChange={(v) => props.onChangeTypicalConditions("way", v)}
                                                {...props.propsTypicalConditions(
                                                    getFieldValue(['schemeTable', index, 'way']),
                                                    props.methodSendingResponse?.data,
                                                )}
                                                options={props.optionsDisabled(
                                                    props.methodSendingResponse?.data,
                                                )}
                                                placeholder={`${
                                                    REQUIRED_FIELDS_USER
                                                        ? 'обязательно для заполнения'
                                                        : 'не обязательно для заполнения'
                                                }`}
                                                rules={[validationRules.required]}
                                            />
                                        );
                                    }}
                                </ProForm.Item>

                                <ProForm.Item
                                    noStyle
                                    shouldUpdate={(prevValues: any, currentValues: any) => {
                                        return (
                                            prevValues.schemeTable[index]?.cond !==
                                                currentValues.schemeTable[index]?.cond ||
                                            prevValues.signingStandardForm !==
                                                currentValues.signingStandardForm
                                        );
                                    }}
                                >
                                    {({ getFieldValue }: any) => {
                                        return (
                                            <ProFormSelect
                                                disabled={props.blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Условия отправки грузов
                                                    </p>
                                                }
                                                colProps={{
                                                    flex: 'auto',
                                                }}
                                                name="cond"
                                                {...props.propsTypicalConditions(
                                                    getFieldValue(['schemeTable', index, 'cond']),
                                                    props.conditionsSendingResponse?.data,
                                                )}
                                                options={props.optionsDisabled(
                                                    props.conditionsSendingResponse?.data,
                                                )}
                                                placeholder={`${
                                                    REQUIRED_FIELDS_USER
                                                        ? 'обязательно для заполнения'
                                                        : 'не обязательно для заполнения'
                                                }`}
                                                rules={[validationRules.required]}
                                            />
                                        );
                                    }}
                                </ProForm.Item>

                                <ProFormText
                                    disabled={props.blockingFiled}
                                    label={
                                        <p className="FormSupplierComponent__subtitle">
                                            Мин. партия отгрузки: в руб./или в транс.ед.
                                        </p>
                                    }
                                    colProps={{ flex: 'auto' }}
                                    name="min"
                                    placeholder="Напр. 1 коробка и т.д."
                                />
                                <ProFormText
                                    disabled={props.blockingFiled}
                                    label={
                                        <p className="FormSupplierComponent__subtitle">
                                            % трансп. затрат от суммы отгрузки
                                        </p>
                                    }
                                    colProps={{ flex: 'auto' }}
                                    name="percent"
                                    placeholder="если доставка за свой счет указать % собств.затрат)"
                                />
                                <ProFormText
                                    disabled={props.blockingFiled}
                                    label={
                                        <p className="FormSupplierComponent__subtitle">
                                            Срок транспортировки груза, дней
                                        </p>
                                    }
                                    colProps={{ flex: 'auto' }}
                                    name="days"
                                    rules={[validationRules.required, { validator: validateDays }]}
                                    placeholder={`${
                                        REQUIRED_FIELDS_USER
                                            ? 'обязательно для заполнения'
                                            : 'не обязательно для заполнения'
                                    }`}
                                />
                            </ProFormGroup>
                        );
                    }}
                </ProFormList>
            </ProCard>

            <ProCard
                title="Контактные данные для размещения заказов"
                bordered
                headerBordered
                style={{
                    marginBlockEnd: 24,
                }}
            >
                <ProFormList
                    name="contactOfProviderTable"
                    min={1}
                    creatorButtonProps={
                        props.blockingFiled
                            ? false
                            : {
                                  creatorButtonText: 'Добавить строку',
                              }
                    }
                    deleteIconProps={
                        props.blockingFiled
                            ? false
                            : {
                                  tooltipText: 'Удалить строку',
                              }
                    }
                    copyIconProps={
                        props.blockingFiled
                            ? false
                            : {
                                  tooltipText: 'Копировать строку',
                              }
                    }
                    // copyIconProps={false}
                >
                    <ProFormGroup size="small">
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={<p className="FormSupplierComponent__subtitle">Производитель</p>}
                            colProps={{ flex: 'auto' }}
                            name="producer"
                            rules={[validationRules.required]}
                        />
                        <ProFormSelect
                            disabled={props.blockingFiled}
                            label={<p className="FormSupplierComponent__subtitle">Сегменты</p>}
                            colProps={{ flex: 'auto' }}
                            name="segment"
                            rules={[validationRules.required]}
                            options={
                                props.waresGroupsResponse?.data
                                    ? props.waresGroupsResponse?.data.map((w, index) => {
                                          return {
                                              value: w.groupId,
                                              label: w.groupName,
                                              key: `${w.groupId}-${index}-segment`,
                                          };
                                      })
                                    : []
                            }
                        />

                        <ProFormSelect
                            disabled={props.blockingFiled}
                            label={<p className="FormSupplierComponent__subtitle">Города</p>}
                            colProps={{ flex: 'auto' }}
                            name="city"
                            rules={[validationRules.required]}
                            options={
                                props.citiesTransportSchemeResponse?.data
                                    ? props.citiesTransportSchemeResponse?.data?.map((c) => {
                                          return {
                                              value: c.id,
                                              label: c.value,
                                              key: `${c.id}`,
                                          };
                                      })
                                    : []
                            }
                        />
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={
                                <p className="FormSupplierComponent__subtitle">ФИО, должность</p>
                            }
                            colProps={{ flex: 'auto' }}
                            name="fio"
                            rules={[
                                validationRules.required,
                                {
                                    validator: validateOnlyRussianLetter,
                                },
                            ]}
                        />
                        <ProFormText
                            disabled={props.blockingFiled}
                            label={<p className="FormSupplierComponent__subtitle">Эл.адрес</p>}
                            colProps={{ flex: 'auto' }}
                            name="email"
                            rules={[
                                validationRules.required,
                                {
                                    type: 'email',
                                    message: 'Пожалуйста, ведите корректный E-mail!',
                                },
                            ]}
                        />
                        <ProFormText
                            disabled={props.blockingFiled}
                            name="phone"
                            label={<p className="FormSupplierComponent__subtitle">Телефон</p>}
                            colProps={{ flex: 'auto' }}
                            rules={[
                                validationRules.required,
                                {
                                    validator: validatePhoneNumber,
                                },
                            ]}
                        />
                        <ProFormTimePicker.RangePicker
                            disabled={props.blockingFiled}
                            label={<p className="FormSupplierComponent__subtitle">Время работы</p>}
                            name="timeRange"
                            colProps={{ flex: 'auto' }}
                            rules={[validationRules.required]}
                            fieldProps={{
                                format: 'HH:mm',
                            }}
                            tooltip="Время для приемки заказов по часовому поясу Покупателя"
                        />
                    </ProFormGroup>
                </ProFormList>
            </ProCard>

            <ProFormGroup size="small">
                <ProForm.Item
                    noStyle
                    shouldUpdate={(prevValues: any, currentValues: any) => {
                        return (
                            prevValues.freeDelivery !== currentValues.freeDelivery ||
                            prevValues.signingStandardForm !== currentValues.signingStandardForm
                        );
                    }}
                >
                    {({ getFieldValue }: any) => {
                        return (
                            <ProFormSelect
                                disabled={props.blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Бесплатная доставка поставщика до
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="freeDelivery"
                                {...props.propsTypicalConditions(
                                    getFieldValue('freeDelivery'),
                                    props.freeDeliveryResponse?.data,
                                )}
                                options={props.optionsDisabled(props.freeDeliveryResponse?.data)}
                                rules={[validationRules.required]}
                            />
                        );
                    }}
                </ProForm.Item>
                <ProFormDependency name={['freeDelivery']}>
                    {({ freeDelivery }) => {
                        const needCity = props.freeDeliveryResponse?.data.find((d) => {
                            return d.value === freeDelivery;
                        })?.needCity;
                        return needCity ? (
                            <ProFormSelect
                                disabled={props.blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Указать в каком городе
                                    </p>
                                }
                                colProps={{ flex: 'auto' }}
                                name="deliveryCity"
                                rules={[validationRules.required]}
                                options={
                                    props.citiesResponse?.data
                                        ? props.citiesResponse?.data?.map((c) => {
                                              return {
                                                  value: c.id,
                                                  label: c.value,
                                              };
                                          })
                                        : []
                                }
                            />
                        ) : (
                            // eslint-disable-next-line react/jsx-no-useless-fragment
                            <></>
                        );
                    }}
                </ProFormDependency>
            </ProFormGroup>

            <ProFormGroup size="small">
                <ProForm.Item
                    noStyle
                    shouldUpdate={(prevValues: any, currentValues: any) => {
                        return (
                            prevValues.pallet !== currentValues.pallet ||
                            prevValues.signingStandardForm !== currentValues.signingStandardForm
                        );
                    }}
                >
                    {({ getFieldValue }: any) => {
                        const signing = getFieldValue('signingStandardForm');
                        const PALLETS_REQUIRED_TEXT =
                            'Наличие поддонов для поставок на РЦ - обязательное условие типового договора. В поле «Наличие поддонов» нужно выбрать «Да»';
                        const PALLETS_NOT_REQUIRED_TEXT =
                            'Наличие поддонов – не обязательное условие договора, если поставщик подтверждает, что будет работать по договору с протоколом разногласий';

                        const extraRules = [
                            {
                                validator: (_: any, val: boolean | undefined) => {
                                    if (signing === 1 && val === false) {
                                        return Promise.reject(new Error(PALLETS_REQUIRED_TEXT));
                                    }
                                    return Promise.resolve();
                                },
                            },
                        ];

                        const showHardError = signing === 1 && getFieldValue('pallet') === false;

                        return (
                            <ProFormSelect
                                disabled={props.blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Осуществляется ли поставщиком доставка товара на поддонах?
                                    </p>
                                }
                                name="pallet"
                                colProps={{ md: 18, xl: 12 }}
                                {...props.propsTypicalConditions(
                                    getFieldValue('pallet'),
                                    YesNoValuesTypical(true),
                                )}
                                fieldProps={{
                                    onChange: () => {
                                        const notificationText =
                                            signing === 0
                                                ? PALLETS_NOT_REQUIRED_TEXT
                                                : PALLETS_REQUIRED_TEXT;
                                        openNotification('info', '', notificationText);
                                    },
                                }}
                                options={props.optionsDisabled(YesNoValuesTypical(true))}
                                rules={[validationRules.required, ...extraRules]}
                                validateStatus={showHardError ? 'error' : undefined}
                            />
                        );
                    }}
                </ProForm.Item>
                <ProFormDependency name={['pallet']}>
                    {({ pallet }) => {
                        return (
                            pallet && (
                                <ProForm.Item
                                    noStyle
                                    shouldUpdate={(prevValues: any, currentValues: any) => {
                                        return (
                                            prevValues.palletsReturn !==
                                                currentValues.palletsReturn ||
                                            prevValues.signingStandardForm !==
                                                currentValues.signingStandardForm
                                        );
                                    }}
                                >
                                    {({ getFieldValue }: any) => {
                                        const signing = getFieldValue('signingStandardForm');
                                        const palletsReturn = getFieldValue('palletsReturn');
                                        const PALLET_RETURN_DISABLED_TEXT =
                                            'Возврат поддонов при работе с РЦ не предусмотрен в типовом договоре. В поле «Возврат поддонов» нужно выбрать «Нет»';
                                        const PALLET_RETURN_ENABLED_TEXT =
                                            'Возврат поддонов можно предусмотреть, если поставщик подтверждает, что будет работать по договору с протоколом разногласий';

                                        const options = YesNoValuesTypical(false).map((o) => ({
                                            label: o.label,
                                            value: o.value,
                                            disabled:
                                                signing === 0
                                                    ? !o.value
                                                    : signing
                                                      ? !o.typicalCondition
                                                      : false,
                                        }));

                                        const extraRules = [
                                            {
                                                validator: (_: any, val: boolean | undefined) => {
                                                    if (signing === 0 && val === false) {
                                                        return Promise.reject(
                                                            new Error(PALLET_RETURN_ENABLED_TEXT),
                                                        );
                                                    }
                                                    if (signing === 1 && val === true) {
                                                        return Promise.reject(
                                                            new Error(PALLET_RETURN_DISABLED_TEXT),
                                                        );
                                                    }
                                                    return Promise.resolve();
                                                },
                                            },
                                        ];

                                        const showHardError =
                                            (signing === 0 && palletsReturn === false) ||
                                            (signing === 1 && palletsReturn === true);

                                        return (
                                            <ProFormSelect
                                                disabled={props.blockingFiled}
                                                label={
                                                    <p className="FormSupplierComponent__subtitle">
                                                        Являются ли поддоны возвратной тарой
                                                    </p>
                                                }
                                                name="palletsReturn"
                                                colProps={{ md: 18, xl: 12 }}
                                                {...props.propsTypicalConditions(
                                                    getFieldValue('palletsReturn'),
                                                    YesNoValuesTypical(false),
                                                )}
                                                fieldProps={{
                                                    onChange: () => {
                                                        const notificationText =
                                                            signing === 0
                                                                ? PALLET_RETURN_ENABLED_TEXT
                                                                : PALLET_RETURN_DISABLED_TEXT;
                                                        openNotification(
                                                            'info',
                                                            '',
                                                            notificationText,
                                                        );
                                                    },
                                                }}
                                                options={options}
                                                rules={[validationRules.required, ...extraRules]}
                                                validateStatus={showHardError ? 'error' : undefined}
                                            />
                                        );
                                    }}
                                </ProForm.Item>
                            )
                        );
                    }}
                </ProFormDependency>
            </ProFormGroup>

            <ProFormGroup size="small">
                <ProForm.Item
                    noStyle
                    shouldUpdate={(prevValues: any, currentValues: any) => {
                        return (
                            prevValues.temperature !== currentValues.temperature ||
                            prevValues.signingStandardForm !== currentValues.signingStandardForm
                        );
                    }}
                >
                    {({ getFieldValue }: any) => {
                        return (
                            <ProFormSelect
                                disabled={props.blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Рекомендуемый температурный режим для грузов
                                    </p>
                                }
                                colProps={{ md: 18, xl: 12 }}
                                name="temperature"
                                {...props.propsTypicalConditions(
                                    getFieldValue('temperature'),
                                    props.tempModesResponse?.data,
                                )}
                                options={props.optionsDisabled(props.tempModesResponse?.data)}
                                rules={[validationRules.required]}
                            />
                        );
                    }}
                </ProForm.Item>
                <ProFormDependency name={['temperature']}>
                    {({ temperature }) => {
                        const needDetail = props.tempModesResponse?.data.find((d) => {
                            return d.value === temperature;
                        })?.needDetail;
                        return needDetail ? (
                            <ProFormText
                                disabled={props.blockingFiled}
                                label={
                                    <p className="FormSupplierComponent__subtitle">
                                        Укажите режим хранения и для каких видов товаров
                                    </p>
                                }
                                rules={[validationRules.required]}
                                colProps={{ flex: 'auto' }}
                                name="temperatureDetail"
                            />
                        ) : (
                            // eslint-disable-next-line react/jsx-no-useless-fragment
                            <></>
                        );
                    }}
                </ProFormDependency>
            </ProFormGroup>
        </StepsForm.StepForm>
    );
});
