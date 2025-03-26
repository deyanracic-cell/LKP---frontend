/* eslint-disable */

import "../styles.css"
import { Button, Form, Input, Modal, Space, Spin } from "antd"
import { IModalChangeApprovalProps } from "types"
import { ReactComponent as ButtonOkWhiteIcon } from "icons/button-ok-white.svg"
import { ReactComponent as ButtonCancelWhiteIcon } from "icons/button-cancel-white.svg"

const { TextArea } = Input

export const ModalChangeApproval: React.FC<IModalChangeApprovalProps> = (
    props
) => {
    const closeModal = () => {
        props.setVisible(false)
    }

    return (
        <Modal
            className="modal"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={
                props.approval
                    ? "Укажите комментарий согласования"
                    : "Укажите комментарий отклонения"
            }
            open={props.visible}
            onCancel={closeModal}
            footer={
                <div>
                    <Button className="red" onClick={closeModal}>
                        <Space>
                            <ButtonCancelWhiteIcon />
                            Отмена
                        </Space>
                    </Button>

                    <Button
                        className="green"
                        onClick={() => props.applyApproval()}
                    >
                        <Space>
                            <ButtonOkWhiteIcon />
                            Подтвердить
                        </Space>
                    </Button>
                </div>
            }
        >
            <Spin spinning={props.loading} delay={300}>
                <Form
                    labelCol={{ span: 6 }}
                    form={props.form}
                    layout="horizontal"
                    size="small"
                >
                    <Form.Item
                        name="comment"
                        label="Комментарий"
                        rules={[{ required: true, message: "" }]}
                    >
                        <TextArea rows={2} />
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    )
}
