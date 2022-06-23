import React from 'react'
import { Button, Form, Input, Modal, Space} from 'antd'
import { ICommentProps } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { ReactComponent as ButtonCancelWhiteIcon } from 'icons/button_cancel_white.svg'
import './styles.css'
const { TextArea } = Input;

export const CommentComponent: React.FC<ICommentProps> = (props: ICommentProps) => {

    return (
        
        <Modal
            className="modal"
            width="calc(30vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title="Коментарий"
            visible={props.visible}
            onCancel={props.closeModal}
            footer={
                <div>
                    <Button className="red" onClick={props.closeModal} key="cancel">
                        <Space>
                            <ButtonCancelWhiteIcon />Отмена
                        </Space>
                    </Button>

                    <Button
                        className="green" key="save"
                        onClick={() => props.applyParameters()}
                    >
                        <Space>
                        <ButtonOkWhiteIcon />Записать и закрыть
                        </Space>
                    </Button>
                </div>
            }
        >
        <Form
            form={props.form}
            size="small"
        >
            <Form.Item
                name="comment"
                // rules={[{ required: true, message: '' }]}
            >
                <TextArea rows={4}/>
            </Form.Item>
        </Form>
        </Modal>
    )
}
