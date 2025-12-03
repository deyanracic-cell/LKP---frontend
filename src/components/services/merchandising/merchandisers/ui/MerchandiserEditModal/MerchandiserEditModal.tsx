import React, { memo, Suspense } from 'react';
import { useSelector } from 'react-redux';

import { Modal } from 'antd';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { classNames } from 'utils/classNames/classNames';

import { MerchandiserEditFormContainer } from '../MerchandiserForm/MerchandiserEditFormContainer';
import MerchandiserFormSkeleton from '../MerchandiserForm/MerchandiserFormSkeleton';

import cls from './MerchandiserEditModal.module.scss';

interface IMerchandiserEditModalProps {
    visible: boolean;
    close: () => void;
}

const MerchandiserEditModal = memo(({ visible, close }: IMerchandiserEditModalProps) => {
    const { selectedMerchandiserGuid } = useSelector(getMerchandisersSelectors);

    return (
        <Modal
            className={classNames('modal', {}, [cls.MerchandiserEditModal])}
            width="700px"
            centered
            keyboard={false}
            maskClosable={false}
            onCancel={close}
            open={visible}
            getContainer={false}
            footer={null}
            closeIcon={<ModalCloseIcon />}
            key={selectedMerchandiserGuid}
            style={{ maxWidth: 'initial' }}
            destroyOnHidden
            styles={{
                body: {
                    maxHeight: '70vh',
                    overflowY: 'auto',
                    paddingRight: 20,
                },
            }}
        >
            <h2>Редактирование сотрудника</h2>
            <Suspense fallback={<MerchandiserFormSkeleton />}>
                <MerchandiserEditFormContainer onClose={close} />
            </Suspense>
        </Modal>
    );
});

export default MerchandiserEditModal;
