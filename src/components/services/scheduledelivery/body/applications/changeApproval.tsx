import 'antd/dist/antd.css'
import '../styles.css'
import { Button, Form, Input, Modal, Spin } from 'antd'
import { ModalChangeApprovalPropsType } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'

const { TextArea } = Input
export default function ModalChangeApproval(
    props: ModalChangeApprovalPropsType
) {
    const closeModal = () => {
        props.setVisible(false)
        // props.setDefaultParameters()
    }

    return (
        <Modal
            className="modal"
            // width="calc(90vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title={
                props.approval
                    ? 'Укажите комментарий согласования'
                    : 'Укажите комментарий отклонения'
            }
            visible={props.visible}
            onCancel={closeModal}
            footer={
                <div>
                    <Button className="red" onClick={closeModal}>
                        <ButtonCancelWhiteIcon />
                        <span
                            style={{
                                verticalAlign: 'text-bottom',
                                marginLeft: '10px',
                            }}
                        >
                            Отмена
                        </span>
                    </Button>

                    <Button
                        className="green"
                        onClick={() => props.applyApproval()}
                    >
                        <ButtonOkWhiteIcon />
                        <span
                            style={{
                                verticalAlign: 'text-bottom',
                                marginLeft: '10px',
                            }}
                        >
                            Подтвердить
                        </span>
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
                        rules={[{ required: true, message: '' }]}
                    >
                        <TextArea rows={2} />
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    )
}
