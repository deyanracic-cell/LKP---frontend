import React from 'react';

import { Button, Form } from 'antd';
import { FormInstance } from 'antd/lib';
import { classNames } from 'utils/classNames/classNames';

import { FormatsSelect } from '../../../../../FormatsSelect';
import { StoreSelect } from '../../../../../StoreSelect';
import { useMerchandisersFilters } from '../../hooks/useMerchandisersFilters';

import cls from './MerchandisersFilters.module.scss';

interface IMerchandisersFiltersProps {
    className?: string;
    onSubmit: () => void;
    form: FormInstance;
}

export const MerchandisersFilters = (props: IMerchandisersFiltersProps) => {
    const { className, onSubmit, form } = props;

    const {
        onFormatsChange,
        onStoreChange,
        checkedStores,
        checkedFormats,
        storesOptions,
        maxCheckedStoresCount,
        onStoreSelectClick,
        storeTooltip,
        formatOptions,
    } = useMerchandisersFilters(form);

    return (
        <Form
            className={classNames(cls.MerchandisersFilters, {}, [className])}
            layout="horizontal"
            form={form}
            size="small"
        >
            <Form.Item name="formats" label="Форматы" className={cls.formats}>
                <FormatsSelect
                    value={checkedFormats}
                    onChange={onFormatsChange}
                    options={formatOptions}
                />
            </Form.Item>

            <Form.Item name="stores" label="Магазины" className={cls.stores} tooltip={storeTooltip}>
                <StoreSelect
                    onOptionClick={onStoreSelectClick}
                    options={storesOptions}
                    value={checkedStores}
                    onChange={onStoreChange}
                    maxCount={maxCheckedStoresCount}
                />
            </Form.Item>

            <Button
                className="green completingApplication__update"
                size="middle"
                htmlType="button"
                onClick={onSubmit}
            >
                Применить
            </Button>
        </Form>
    );
};
