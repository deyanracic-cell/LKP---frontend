import React, { memo } from 'react';

import { FormInstance, Modal } from 'antd';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { classNames } from 'utils/classNames/classNames';

import MerchandiserCreateFormContainer from '../MerchandiserForm/MerchandiserCreateFormContainer';

import cls from './CreateMerchandiserModal.module.scss';

interface ICreateMerchandiserModalProps {
    visible: boolean;
    close: () => void;
    form: FormInstance;
}

export const CreateMerchandiserModal = memo(
    ({ visible, close, form }: ICreateMerchandiserModalProps) => {
        return (
            <Modal
                className={classNames(cls.CreateMerchandiserModal, {}, ['modal'])}
                width="720px"
                centered
                keyboard={false}
                maskClosable={false}
                open={visible}
                onCancel={close}
                footer={null}
                closeIcon={<ModalCloseIcon />}
                styles={{
                    body: {
                        maxHeight: '70vh',
                        overflowY: 'auto',
                        paddingRight: 20,
                    },
                }}
                style={{ maxWidth: 'initial' }}
                destroyOnHidden
            >
                <h2>Добавление сотрудника</h2>
                <MerchandiserCreateFormContainer form={form} onClose={close} />
            </Modal>
        );
    },
);
