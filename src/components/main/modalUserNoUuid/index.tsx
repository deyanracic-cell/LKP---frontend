import {
  Button,
  Flex,
  Modal,
  Row,
  Space,
  Typography,
} from "antd";

import { LogoutOutlined } from "@ant-design/icons"
interface ModalUserNoUuidProps {
  logout: () => void
}

export const ModalUserNoUuid: React.FC<ModalUserNoUuidProps> = (props) => {
    return (
        <Modal
            title={
                <Typography.Title level={5} style={{ textAlign: 'center' }}>
                    Внимание!
                </Typography.Title>
            }
            open={true}
            centered={true}
            closeIcon={false}
            footer={null}
        >
            <Flex vertical gap="middle" justify="center" align="center">
                <Typography.Text>
                    Пользователь ещё не согласован, попробуйте позднее
                </Typography.Text>
                <Button
                    className="primary"
                    key={'exit'}
                    size="middle"
                    htmlType="button"
                    style={{ marginLeft: '3px' }}
                    onClick={props.logout}
                >
                    <Space>
                        <LogoutOutlined />
                        Выйти
                    </Space>
                </Button>
            </Flex>
        </Modal>
    )
}
