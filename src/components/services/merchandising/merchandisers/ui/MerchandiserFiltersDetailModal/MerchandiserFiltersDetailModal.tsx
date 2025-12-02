import React, { useCallback } from 'react';

import { Form, Modal } from 'antd';
import { FormInstance } from 'antd/lib';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { classNames } from 'utils/classNames/classNames';

import { CitySelect } from '../../../../../CitySelect';
import { FormatsSelect } from '../../../../../FormatsSelect';
import { StoreSelect } from '../../../../../StoreSelect';
import { BaseButton } from '../../../../../ui/BaseButton/BaseButton';
import { TitleModal } from '../../../../../ui/titleModal/titleModal';
import { useMerchandisersFilters } from '../../hooks/useMerchandisersFilters';

import cls from './MerchandiserFiltersDetailModal.module.scss';

interface MerchandiserToolbarFiltersModalProps {
    className?: string;
    visible: boolean;
    onClose: () => void;
    onSubmit?: () => void;
    form: FormInstance;
}

export const MerchandiserFiltersDetailModal = (props: MerchandiserToolbarFiltersModalProps) => {
    const { className, visible, onClose, onSubmit, form } = props;

    const {
        onFormatsChange,
        onStoreChange,
        checkedStores,
        storeTooltip,
        formatOptions,
        checkedFormats,
        checkedCities,
        onCityChange,
        storesOptions,
        maxCheckedStoresCount,
        onStoreSelectClick,
    } = useMerchandisersFilters(form);

    const handleApplyFilters = useCallback(() => {
        onSubmit?.();
        onClose();
    }, [onClose, onSubmit]);

    return (
        <Modal
            className={classNames(cls.MerchandiserToolbarFiltersModal, {}, [className, 'modal'])}
            width="500px"
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={<TitleModal text="Фильтры" />}
            open={visible}
            onCancel={onClose}
            footer={null}
            closeIcon={<ModalCloseIcon />}
            style={{ top: 100 }}
        >
            <Form
                className={classNames(cls.MerchandisersFilters, {}, [className])}
                layout="horizontal"
                form={form}
                size="small"
            >
                <Form.Item name="cities" label="Города">
                    <CitySelect
                        value={checkedCities}
                        onChange={onCityChange}
                        maxTagCount="responsive"
                    />
                </Form.Item>

                <Form.Item name="formats" label="Форматы" className={cls.formats}>
                    <FormatsSelect
                        value={checkedFormats}
                        onChange={onFormatsChange}
                        options={formatOptions}
                    />
                </Form.Item>

                <Form.Item
                    name="stores"
                    label="Магазины"
                    className={cls.stores}
                    tooltip={storeTooltip}
                >
                    <StoreSelect
                        onOptionClick={onStoreSelectClick}
                        value={checkedStores}
                        onChange={onStoreChange}
                        options={storesOptions}
                        maxCount={maxCheckedStoresCount}
                    />
                </Form.Item>

                <BaseButton
                    className="green"
                    onClick={handleApplyFilters}
                    text="Применить"
                    type="submit"
                />
            </Form>
        </Modal>
    );
};
