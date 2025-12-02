import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { message, Modal, Tooltip } from 'antd';
import { useUpdateMerchandiserMutation } from 'api/merchandisers/api';
import { IMerchandiserDetail } from 'api/merchandisers/types';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';
import { DeactivateReasonEnum, MerchandiserStatusEnum } from 'types/merchandisers';

import { MerchandiserActivateModal } from '../MerchandiserActivateModal/MerchandiserActivateModal';
import { MerchandiserDeactivateModal } from '../MerchandiserDeactivateModal/MerchandiserDeactivateModal';

import cls from './MerchandiserStatusControl.module.scss';

interface MerchandiserStatusProps {
    className?: string;
    status: IMerchandiserDetail['status'] | undefined;
    reason: DeactivateReasonEnum;
    closeParentModal?: () => void;
}

const deactivationUnavailableText =
    'Деактивация недоступна. Дождитесь завершения активации сотрудника.';

export const MerchandiserStatusControl = ({
    className,
    status,
    reason,
    closeParentModal,
}: MerchandiserStatusProps) => {
    const dispatch = useAppDispatch();
    const { selectedMerchandiserGuid } = useSelector(getMerchandisersSelectors);
    const [updateMerchandiser, { isLoading }] = useUpdateMerchandiserMutation();

    const [isDeactivateOpened, setIsDeactivateOpened] = useState(false);
    const [isActivateOpened, setIsActivateOpened] = useState(false);
    const [isDeleteModalOpened, setIsDeleteModalOpened] = useState(false);

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const isActivateMode = useMemo(() => status === 'Деактивирован', [status]);

    const disabled = useMemo(() => {
        return status === MerchandiserStatusEnum.ActivationRequested;
    }, [status]);

    const textBtn = isActivateMode ? 'Активировать' : 'Деактивировать';

    const showDeactivateBtn = useMemo(() => {
        return status !== MerchandiserStatusEnum.Creation;
    }, [status]);

    const canDelete = useMemo(() => {
        return (
            status === MerchandiserStatusEnum.Creation ||
            status === MerchandiserStatusEnum.ChangesNotUploaded
        );
    }, [status]);

    const fastActivate = useCallback(async () => {
        if (!selectedMerchandiserGuid) return;
        try {
            await updateMerchandiser({
                guid: selectedMerchandiserGuid,
                data: {
                    status: MerchandiserStatusEnum.ActivationRequested,
                    supplierId,
                },
            }).unwrap();

            closeParentModal?.();
            dispatch(getMerchandisers({ supplierId }));
        } catch {
            message.error('Не удалось активировать сотрудника');
        }
    }, [selectedMerchandiserGuid, updateMerchandiser, supplierId, closeParentModal, dispatch]);

    const onClick = useCallback(() => {
        if (isActivateMode) {
            setIsActivateOpened(true);
            return;
        }

        setIsDeactivateOpened(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isActivateMode, reason, fastActivate]);

    const onDeactivateClose = useCallback(() => {
        setIsDeactivateOpened(false);
    }, []);

    const onActivateClose = useCallback(() => {
        setIsActivateOpened(false);
    }, []);

    const openDeleteModal = useCallback(() => {
        setIsDeleteModalOpened(true);
    }, []);

    const closeDeleteModal = useCallback(() => {
        setIsDeleteModalOpened(false);
    }, []);

    const onDeleteMerchandiser = useCallback(async () => {
        try {
            await updateMerchandiser({
                guid: selectedMerchandiserGuid,
                data: {
                    deleteMark: true,
                    supplierId,
                },
            }).unwrap();
            closeParentModal?.();
            dispatch(getMerchandisers({ supplierId }));
        } catch {
            // empty
        }
    }, [closeParentModal, dispatch, selectedMerchandiserGuid, supplierId, updateMerchandiser]);

    const button = (
        <button
            type="button"
            className={cls.deactivateBtn}
            onClick={onClick}
            disabled={isLoading || disabled}
        >
            {textBtn}
        </button>
    );

    return (
        <div className={className}>
            {showDeactivateBtn &&
                !canDelete &&
                (disabled ? (
                    <Tooltip title={deactivationUnavailableText}>{button}</Tooltip>
                ) : (
                    button
                ))}

            {/* возможность удаления */}
            {canDelete && (
                <button
                    type="button"
                    className={cls.deactivateBtn}
                    onClick={openDeleteModal}
                    disabled={isLoading}
                >
                    Удалить
                </button>
            )}

            {/* Деактивация */}
            <MerchandiserDeactivateModal
                isOpen={isDeactivateOpened}
                onClose={onDeactivateClose}
                reason={reason}
                closeParentModal={closeParentModal}
            />

            <MerchandiserActivateModal
                isOpen={isActivateOpened}
                onClose={onActivateClose}
                reason={reason}
                closeParentModal={closeParentModal}
            />

            <Modal
                open={isDeleteModalOpened}
                onCancel={closeDeleteModal}
                onOk={onDeleteMerchandiser}
                centered
                width={400}
            >
                <h2>
                    Вы действительно хотите удалить мерчандайзера? Данные будут безвозвратно
                    удалены!
                </h2>
            </Modal>
        </div>
    );
};
