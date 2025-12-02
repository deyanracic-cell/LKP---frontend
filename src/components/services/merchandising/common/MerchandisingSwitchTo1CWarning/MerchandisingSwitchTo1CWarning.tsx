import React, { useState } from 'react';

import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Button, Flex, Modal, Tooltip, Typography } from 'antd';

import RedirectToOneCModal from '../../../menu/modal/RedirectToOneCModal';

import cls from './мerchandisingSwitchTo1CWarning.module.scss';

export const MerchandisingSwitchTo1CWarning = () => {
    const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
    const [isRedirectModalOpen, setIsRedirectModalOpen] = useState(false);

    const openQuestionModal = () => setIsQuestionModalOpen(true);
    const closeQuestionModal = () => setIsQuestionModalOpen(false);

    const openRedirectModal = () => setIsRedirectModalOpen(true);
    const closeRedirectModal = () => setIsRedirectModalOpen(false);

    const handleGoToOldVersion = () => {
        closeQuestionModal();
        openRedirectModal();
    };

    return (
        <>
            <Tooltip title="Вы можете перейти на старую версию (1С)">
                <Flex align="center" gap={8} onClick={openQuestionModal} className="pointer">
                    <ExclamationCircleOutlined className={cls.icon} />
                    <span>Перейти в 1с ЛКП (резервный канал)</span>
                </Flex>
            </Tooltip>

            <Modal
                title={
                    <Typography.Title level={5} style={{ textAlign: 'center' }}>
                        Перейти на старую версию ЛКП?
                    </Typography.Title>
                }
                open={isQuestionModalOpen}
                centered
                footer={
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
                        <Button onClick={closeQuestionModal}>Остаться в веб-версии</Button>
                        <Button type="primary" onClick={handleGoToOldVersion}>
                            Перейти в 1С ЛКП
                        </Button>
                    </div>
                }
                onCancel={closeQuestionModal}
            >
                <Typography.Paragraph style={{ textAlign: 'center', marginBottom: 16 }}>
                    Если у вас возникли сложности с текущей версией ЛКП, вы можете перейти на старую
                    версию в 1С.
                </Typography.Paragraph>
                <Typography.Text type="danger" style={{ display: 'block', textAlign: 'center' }}>
                    Обратите внимание: старая версия будет доступна только до 1 февраля 2026 года.
                </Typography.Text>
            </Modal>

            <RedirectToOneCModal isOpen={isRedirectModalOpen} closeModal={closeRedirectModal} />
        </>
    );
};
