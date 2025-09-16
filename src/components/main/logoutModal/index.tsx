import { FC } from 'react';

import { LogoutOutlined } from '@ant-design/icons';
import { Button, Flex, Modal, Space, Typography } from 'antd';

interface ModalUserNoUuidProps {
    show: boolean;
    closeModal: () => void;
    text: string;
    logout: () => void;
}

const LogoutModal: FC<ModalUserNoUuidProps> = ({ show, closeModal, text, logout }) => {
    return (
        <Modal
            title={
                <Typography.Title level={5} style={{ textAlign: 'center' }}>
                    Внимание!
                </Typography.Title>
            }
            open={show}
            centered
            closeIcon
            footer={null}
            onCancel={closeModal}
        >
            <Flex vertical gap="middle" justify="center" align="center">
                <Typography.Text style={{ textAlign: 'center' }}>{text}</Typography.Text>
                <Button
                    className="primary"
                    key="exit"
                    size="middle"
                    htmlType="button"
                    style={{ marginLeft: '3px' }}
                    onClick={logout}
                >
                    <Space>
                        <LogoutOutlined />
                        Выйти
                    </Space>
                </Button>
            </Flex>
        </Modal>
    );
};

export default LogoutModal;
