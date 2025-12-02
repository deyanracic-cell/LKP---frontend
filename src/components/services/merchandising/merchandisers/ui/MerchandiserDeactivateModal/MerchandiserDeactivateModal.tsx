import React, { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { Button, Flex, Form, Input, Modal, Radio } from 'antd';
import { useUpdateMerchandiserMutation } from 'api/merchandisers/api';
import { IMerchandiserDetail } from 'api/merchandisers/types';
import { DeactivateReasonLabels } from 'const/merchandising';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { IRootState } from 'redux/reducers/state';
import { useAppDispatch } from 'redux/store';
import { getMerchandisersSelectors } from 'selectors/merchandising/merchandisersSelectors';
import { getMerchandisers } from 'services/merchandising/getMerchandisers';
import { DeactivateReasonEnum, MerchandiserStatusEnum } from 'types/merchandisers';

import { TitleModal } from '../../../../../ui/titleModal/titleModal';

interface MerchandiserDeactivateModalProps {
    className?: string;
    isOpen: boolean;
    onClose: () => void;
    reason: DeactivateReasonEnum;
    closeParentModal?: () => void;
}

const ORDER: DeactivateReasonEnum[] = [DeactivateReasonEnum.Voluntary, DeactivateReasonEnum.Other];

const options = ORDER.map((v) => ({
    value: v,
    label: DeactivateReasonLabels[v],
}));

type ModalFields = Pick<IMerchandiserDetail, 'reasonForDeactivation' | 'commentForDeactivation'>;

export const MerchandiserDeactivateModal = ({
    className,
    isOpen,
    onClose,
    reason,
    closeParentModal,
}: MerchandiserDeactivateModalProps) => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm<Partial<ModalFields>>();
    const [updateMerchandiser, { isLoading }] = useUpdateMerchandiserMutation();
    const { selectedMerchandiserGuid } = useSelector(getMerchandisersSelectors);

    useEffect(() => {
        if (isOpen) {
            form.setFieldsValue({
                reasonForDeactivation: reason,
                commentForDeactivation: '',
            });
        } else {
            form.resetFields();
        }
    }, [isOpen, reason, form]);

    const handleCancel = () => {
        form.resetFields();
        onClose();
    };

    const supplierId = useSelector((state: IRootState) => {
        return state.user.currentSupplier.id;
    });

    const onConfirm = useCallback(async () => {
        try {
            const vals = await form.validateFields();
            const { reasonForDeactivation, commentForDeactivation } = vals;

            if (!selectedMerchandiserGuid) return;

            await updateMerchandiser({
                guid: selectedMerchandiserGuid,
                data: {
                    reasonForDeactivation,
                    commentForDeactivation,
                    status: MerchandiserStatusEnum.Deactivated,
                    supplierId,
                },
            }).unwrap();

            form.resetFields();
            onClose();
            closeParentModal?.();
            dispatch(getMerchandisers({ supplierId }));
        } catch {
            // empty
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
            title={<TitleModal text="Деактивация мерчандайзера" />}
            onCancel={handleCancel}
            open={isOpen}
            footer={null}
            closeIcon={<ModalCloseIcon />}
        >
            <div>
                <Form form={form} layout="vertical">
                    <Flex vertical gap={20}>
                        <Form.Item
                            name="reasonForDeactivation"
                            rules={[
                                {
                                    required: true,
                                    message: 'Выберите причину',
                                },
                            ]}
                        >
                            <Radio.Group
                                options={options}
                                onChange={(e) => {
                                    form.setFieldValue('reasonForDeactivation', e.target.value);
                                }}
                            />
                        </Form.Item>

                        <Form.Item
                            name="commentForDeactivation"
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
                    <Button onClick={handleCancel} htmlType="button">
                        Отмена
                    </Button>
                    <Button
                        type="primary"
                        onClick={onConfirm}
                        htmlType="button"
                        loading={isLoading}
                    >
                        Деактивировать
                    </Button>
                </Flex>
            </div>
        </Modal>
    );
};
