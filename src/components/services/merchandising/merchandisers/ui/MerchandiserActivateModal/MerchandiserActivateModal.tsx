import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Flex, Form, Input, Modal } from 'antd';
import { useUpdateMerchandiserMutation } from 'api/merchandisers/api';
import { IMerchandiserDetail } from 'api/merchandisers/types';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';
import { DeactivateReasonEnum, MerchandiserStatusEnum } from 'types/merchandisers';

import { TitleModal } from '../../../../../ui/titleModal/titleModal';

interface MerchandiserActivateModalProps {
    className?: string;
    isOpen: boolean;
    onClose: () => void;
    closeParentModal?: () => void;
    reason?: DeactivateReasonEnum;
}

type ModalFields = Pick<IMerchandiserDetail, 'commentForActivation'>;

export const MerchandiserActivateModal = ({
    className,
    isOpen,
    onClose,

    closeParentModal,
    reason,
}: MerchandiserActivateModalProps) => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm<Partial<ModalFields>>();
    const [updateMerchandiser, { isLoading }] = useUpdateMerchandiserMutation();
    const { selectedMerchandiserGuid } = useSelector(getMerchandisersSelectors);

    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            form.setFieldsValue({ commentForActivation: '' });
            setSubmitError(null); // очищаем ошибку при открытии
        } else {
            form.resetFields();
            setSubmitError(null);
        }
    }, [isOpen, form]);

    const handleCancel = () => {
        form.resetFields();
        setSubmitError(null);
        onClose();
    };

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const onConfirm = useCallback(async () => {
        try {
            setSubmitError(null);
            const { commentForActivation } = await form.validateFields();
            if (!selectedMerchandiserGuid) return;

            await updateMerchandiser({
                guid: selectedMerchandiserGuid,
                data: {
                    commentForActivation,
                    status: MerchandiserStatusEnum.ActivationRequested,
                    supplierId,
                },
            }).unwrap();

            form.resetFields();
            onClose();
            closeParentModal?.();
            dispatch(getMerchandisers({ supplierId }));
        } catch (err) {
            // модалку НЕ закрываем, показываем ошибку
            setSubmitError(
                'Ошибка активации мерчандайзера. Пожалуйста, повторите попытку позднее.',
            );
        }
    }, [
        closeParentModal,
        dispatch,
        form,
        onClose,
        selectedMerchandiserGuid,
        supplierId,
        updateMerchandiser,
    ]);

    return (
        <Modal
            className={`modal ${className ?? ''}`}
            width="420px"
            centered
            keyboard={false}
            maskClosable={false}
            title={<TitleModal text="Активация мерчандайзера" />}
            onCancel={handleCancel}
            open={isOpen}
            footer={null}
            closeIcon={<ModalCloseIcon />}
        >
            <div>
                {submitError && (
                    <div style={{ color: 'red', fontSize: '18px', marginBottom: '20px' }}>
                        {submitError}
                    </div>
                )}

                <Form
                    form={form}
                    layout="vertical"
                    onValuesChange={() => {
                        if (submitError) setSubmitError(null);
                    }}
                >
                    <Flex vertical>
                        {reason && (
                            <Form.Item label="Текущая причина деактивации">
                                <Input value={reason} disabled />
                            </Form.Item>
                        )}

                        <Form.Item
                            name="commentForActivation"
                            label="Комментарий"
                            rules={[
                                {
                                    required: true,
                                    message: 'Заполните комментарий',
                                },
                            ]}
                            layout="vertical"
                        >
                            <Input.TextArea rows={4} maxLength={500} allowClear />
                        </Form.Item>
                    </Flex>
                </Form>

                <Flex gap={20} justify="end">
                    <Button onClick={handleCancel} htmlType="button" disabled={isLoading}>
                        Отмена
                    </Button>
                    <Button
                        type="primary"
                        onClick={onConfirm}
                        htmlType="button"
                        loading={isLoading}
                    >
                        Отправить заявку
                    </Button>
                </Flex>
            </div>
        </Modal>
    );
};
