import React, { memo, useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { PhoneOutlined } from '@ant-design/icons';
import { Checkbox, CheckboxChangeEvent, DatePicker, Flex, Form, FormInstance, Input } from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';
import { Rule } from 'antd/es/form';
import { message } from 'antd/lib';
import { MaskedInput } from 'antd-mask-input';
import { IMerchandiserDetail } from 'api/merchandisers/types';
import { MerchandiserStatusLabels } from 'const/merchandising';
import dayjs from 'dayjs';
import {
    getMerchandisingAvailableFormats,
    getMerchandisingAvailableStores,
} from 'selectors/merchandising/merchandising';
import { MerchandiserStatusEnum } from 'types/merchandisers';
import {
    commonRules,
    emailRules,
    formatFioStringWithInitials,
    passportNumberRules,
    passportSeriesRules,
} from 'utils/merchandising';
import { validateInnIndividual } from 'utils/validationRules';

import { CitySelect } from '../../../../../CitySelect';
import { FormatsSelect } from '../../../../../FormatsSelect';
import { BaseButton } from '../../../../../ui/BaseButton/BaseButton';
import { ButtonDashed } from '../../../../../ui/buttonDashed/buttonDashed';
import { MerchandiserPhotoField } from '../MerchandiserPhotoField/MerchandiserPhotoField';
import { MerchandiserStatusControl } from '../MerchandiserStatusControl/MerchandiserStatusControl';
import { MerchandiserStores } from '../MerchandiserStores/MerchandiserStores';

import cls from './MerchandiserForm.module.scss';

interface MerchandiserFormProps {
    close?: () => void;
    onFinish: (values: IMerchandiserDetail) => void | Promise<void>;
    isEdit?: boolean;
    form: FormInstance;
    initialValues?: IMerchandiserDetail;
    onValuesChange?: (changed: Partial<IMerchandiserDetail>, all: IMerchandiserDetail) => void;
    handleExportToStores?: () => void;
    loading: boolean;
    canSave?: boolean;
}

const minAgeDate = dayjs().add(-16, 'year');
const adjustedMinAgeDate = minAgeDate.date(
    minAgeDate.date() > dayjs(minAgeDate).daysInMonth()
        ? dayjs(minAgeDate).daysInMonth()
        : minAgeDate.date(),
);

export const MerchandiserForm = memo((props: MerchandiserFormProps) => {
    const {
        isEdit,
        form,
        close,
        onFinish,
        onValuesChange,
        initialValues,
        handleExportToStores,
        loading,
        canSave = true,
    } = props;

    const [liveAll, setLiveAll] = useState(false);
    const [showSelectedStores, setShowSelectedStores] = useState(false);
    const [checkedFormats, setCheckedFormats] = useState<string[]>([]);
    const [checkedCities, setCheckedCities] = useState<string[]>([]);

    const formatOptions = useSelector(getMerchandisingAvailableFormats);
    const allStores = useSelector(getMerchandisingAvailableStores);

    const status = Form.useWatch<MerchandiserStatusEnum | undefined>('status', form);
    const surname = Form.useWatch('surname', form);
    const name = Form.useWatch('name', form);
    const patronymic = Form.useWatch('patronymic', form);

    const maxDateOfBirth = useMemo(() => {
        return dayjs().subtract(16, 'year');
    }, []);

    const initialsString = useMemo(() => {
        return formatFioStringWithInitials(`${surname} ${name} ${patronymic}`);
    }, [name, patronymic, surname]);

    const showExportBtn = useMemo(() => {
        const s = status;
        if (!s) return false;
        return (
            isEdit &&
            (s === MerchandiserStatusEnum.Creation ||
                s === MerchandiserStatusEnum.ChangesNotUploaded)
        );
    }, [status, isEdit]);

    const disabledExportBtn = useMemo(() => {
        const s = status;
        if (!s) return false;
        return s === MerchandiserStatusEnum.UploadedToStores;
    }, [status]);

    const filteredStores = useMemo(() => {
        let stores = allStores;
        const merchandiserStores: string[] = (form.getFieldValue('stores') ?? []).map(String);

        if (showSelectedStores) {
            stores = stores.filter((store) => merchandiserStores.includes(String(store.id)));
        }

        if (checkedCities.length) {
            stores = stores.filter((store) => checkedCities.includes(String(store.city.id)));
        }

        if (checkedFormats.length) {
            stores = stores.filter((store) => checkedFormats.includes(String(store.format.id)));
        }

        return stores;
    }, [allStores, checkedCities, checkedFormats, form, showSelectedStores]);

    const visibleIdSet = useMemo(() => new Set(filteredStores.map((s) => s.id)), [filteredStores]);

    const innRules = useMemo<Rule[]>(() => {
        const rules: Rule[] = [
            {
                validator: (_, value) => validateInnIndividual(value),
            },
        ];

        if (isEdit && liveAll) {
            rules.unshift({
                required: true,
                message: 'Поле обязательно для заполнения',
            });
        }

        return rules;
    }, [isEdit, liveAll]);

    const canValidate = useMemo(() => {
        return isEdit && liveAll ? ['onChange'] : [];
    }, [isEdit, liveAll]);

    const onSubmitHandler = useCallback(async () => {
        setLiveAll(false);
        form.setFields(form.getFieldsError().map((el) => ({ name: el.name, errors: [] })));

        try {
            await form.validateFields(['surname', 'name', 'dateOfBirth']);
            const values = form.getFieldsValue();
            onFinish(values);
        } catch {
            message.error('Не заполнены обязательные поля');
        } finally {
            setLiveAll(false);
        }
    }, [form, onFinish]);

    const onExportClick = useCallback(async () => {
        setLiveAll(true);
        try {
            await form.validateFields();
            setLiveAll(false);
            handleExportToStores?.();
        } catch {
            message.error('Не заполнены обязательные поля');
        }
    }, [form, handleExportToStores]);

    const onChangeSelectedStores = useCallback((e: CheckboxChangeEvent) => {
        setShowSelectedStores(e.target.checked);
    }, []);

    const onFormatsChange = useCallback((checkedValues: string[]) => {
        setCheckedFormats(checkedValues);
    }, []);

    const onCityChange = useCallback((checkedValues: string[]) => {
        setCheckedCities(checkedValues);
    }, []);

    return (
        <Form
            labelCol={{ span: 7 }}
            form={form}
            layout="horizontal"
            size="small"
            className={cls.MerchandiserForm}
            initialValues={initialValues}
            onValuesChange={onValuesChange}
            preserve={false}
            requiredMark={false}
        >
            <div className={cls.stickyWrap}>
                <Flex gap={10} className={cls.totalInfo}>
                    <Form.Item name="photoName" hidden label="название фото">
                        <Input />
                    </Form.Item>
                    <Form.Item
                        style={{ marginBottom: 0 }}
                        name="photo"
                        valuePropName="value"
                        trigger="onChange"
                        getValueFromEvent={(base64: string | null, fileName: string | null) => {
                            form.setFieldValue?.('photoName', fileName ?? undefined);
                            return base64;
                        }}
                        rules={[
                            {
                                validator: async (_rule, value) => {
                                    if (typeof value === 'string' && value.length > 0) return;
                                    throw new Error('Загрузите фото');
                                },
                            },
                        ]}
                        validateTrigger={canValidate}
                        required
                    >
                        <MerchandiserPhotoField />
                    </Form.Item>

                    {isEdit && (
                        <Flex vertical>
                            <h3>{initialsString}</h3>

                            <Form.Item name="status">
                                {status && (
                                    <h3 style={{ color: 'green' }}>
                                        {MerchandiserStatusLabels[status]}
                                    </h3>
                                )}
                            </Form.Item>

                            <Form.Item name="reasonForDeactivation" style={{ marginBottom: 0 }}>
                                <MerchandiserStatusControl
                                    status={status}
                                    reason={form.getFieldValue('reasonForDeactivation')}
                                    closeParentModal={close}
                                />
                            </Form.Item>
                        </Flex>
                    )}
                </Flex>
            </div>

            <Form.Item
                name="surname"
                label="Фамилия"
                rules={commonRules}
                validateTrigger={['onChange']}
            >
                <Input />
            </Form.Item>

            <Form.Item name="name" label="Имя" rules={commonRules} validateTrigger={['onChange']}>
                <Input />
            </Form.Item>

            <Form.Item
                name="patronymic"
                label="Отчество"
                rules={commonRules}
                validateTrigger={canValidate}
                tooltip='В случае отсутствия отчества необходимо написать "нет отчества" - для тех пользователей, у которых нет отчества'
            >
                <Input />
            </Form.Item>

            <Form.Item name="dateOfBirth" label="Дата рождения" rules={commonRules}>
                <DatePicker
                    format="DD.MM.YYYY"
                    style={{ width: '100%' }}
                    locale={locale}
                    defaultPickerValue={adjustedMinAgeDate}
                    disabledDate={(current) => {
                        return current && current.isAfter(maxDateOfBirth, 'day');
                    }}
                />
            </Form.Item>

            <Form.Item
                name="phone"
                label="Номер телефона"
                rules={commonRules}
                validateTrigger={canValidate}
            >
                <MaskedInput
                    size="small"
                    mask="+7 000 000 00 00"
                    addonBefore={<PhoneOutlined rev={undefined} />}
                />
            </Form.Item>

            <Form.Item label="Паспорт" className={cls.passport} required={isEdit && liveAll}>
                <Form.Item
                    hasFeedback
                    name="passportSeries"
                    className={cls.passportItem}
                    rules={passportSeriesRules}
                    validateTrigger={canValidate}
                >
                    <Input placeholder="серия" />
                </Form.Item>

                <Form.Item
                    hasFeedback
                    name="passportNumber"
                    className={cls.passportItem}
                    rules={passportNumberRules}
                    validateTrigger={canValidate}
                >
                    <Input placeholder="номер" />
                </Form.Item>
            </Form.Item>

            <Form.Item
                name="medicalBookNumber"
                label="Номер медкнижки"
                rules={commonRules}
                validateTrigger={canValidate}
            >
                <Input placeholder="Номер медкнижки" maxLength={10} />
            </Form.Item>

            <Form.Item name="inn" label="ИНН" rules={innRules}>
                <Input maxLength={12} />
            </Form.Item>

            <Form.Item
                name="responsibleName"
                label="ФИО ответственного за мерчандайзера"
                className={cls.responsibleFullName}
                rules={commonRules}
                validateTrigger={canValidate}
            >
                <Input />
            </Form.Item>

            <Form.Item
                name="responsiblePhone"
                label="Телефон ответственного"
                rules={commonRules}
                validateTrigger={canValidate}
            >
                <MaskedInput
                    size="small"
                    mask="+7 000 000 00 00"
                    addonBefore={<PhoneOutlined rev={undefined} />}
                />
            </Form.Item>

            <Form.Item
                name="responsibleEmail"
                label="Эл. почта ответственного"
                rules={emailRules}
                validateTrigger={canValidate}
            >
                <Input />
            </Form.Item>

            <Flex
                justify="space-between"
                style={{
                    marginBottom: '20px',
                }}
                gap={20}
            >
                <CitySelect
                    value={checkedCities}
                    onChange={onCityChange}
                    style={{ width: '100%', maxWidth: '200px' }}
                    maxTagCount="responsive"
                />

                <FormatsSelect
                    value={checkedFormats}
                    onChange={onFormatsChange}
                    options={formatOptions}
                    style={{ flex: 1 }}
                />

                <Checkbox
                    style={{ flex: 1 }}
                    checked={showSelectedStores}
                    onChange={onChangeSelectedStores}
                >
                    Показать доступные
                </Checkbox>
            </Flex>

            <Form.Item
                name="stores"
                rules={[
                    {
                        validator: async (_rule, value) => {
                            if (Array.isArray(value) && value.length > 0) return;
                            throw new Error('Добавьте хотя бы один магазин');
                        },
                    },
                ]}
                validateTrigger={isEdit && liveAll ? ['onChange'] : []}
                getValueFromEvent={(next: string[] | undefined) => {
                    const nextVisible = Array.isArray(next) ? next : [];
                    const prev = (form.getFieldValue('stores') ?? []) as string[];

                    const hiddenSelected = prev.filter((id) => !visibleIdSet.has(id));

                    return Array.from(new Set([...hiddenSelected, ...nextVisible]));
                }}
            >
                <MerchandiserStores stores={filteredStores} className={cls.stores} />
            </Form.Item>

            <Form.Item shouldUpdate>
                {() => {
                    return (
                        <Flex
                            gap={20}
                            style={{
                                paddingBottom: '10px',
                                marginTop: '20px',
                            }}
                        >
                            <ButtonDashed text="Отмена" onClick={close} />

                            {showExportBtn && (
                                <ButtonDashed
                                    text="Выгрузить на магазины"
                                    onClick={onExportClick}
                                    disabled={loading || disabledExportBtn}
                                />
                            )}

                            <BaseButton
                                className={cls.createBtn}
                                text="Сохранить"
                                type="button"
                                onClick={onSubmitHandler}
                                disabled={!canSave || loading}
                            />
                        </Flex>
                    );
                }}
            </Form.Item>
        </Form>
    );
});
