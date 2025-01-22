/* eslint-disable */

import React from "react"
import { Button, Form, Input } from "antd"
import { ICommentProps } from "types"
import "./styles.css"
import { ModalDraggable } from "containers/main/draggableModal"
import { CloseOutlined, CheckCircleOutlined } from "@ant-design/icons"
const { TextArea } = Input

export const CommentComponent: React.FC<ICommentProps> = (
    props: ICommentProps
) => {
    return (
        <ModalDraggable
            className="modal"
            width="calc(30vw)"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            title="Коментарий"
            open={props.visible}
            onCancel={props.closeModal}
            footer={
                <div>
                    <Button
                        className="red"
                        onClick={props.closeModal}
                        key="cancel"
                        icon={<CloseOutlined rev={undefined} />}
                    >
                        {" "}
                        Отмена
                    </Button>

                    <Button
                        className="green"
                        key="save"
                        icon={<CheckCircleOutlined rev={undefined} />}
                        onClick={() => props.applyParameters()}
                    >
                        Записать и закрыть
                    </Button>
                </div>
            }
        >
            <Form form={props.form} size="small">
                <Form.Item
                    name="comment"
                    // rules={[{ required: true, message: '' }]}
                >
                    <TextArea rows={4} />
                </Form.Item>
            </Form>
        </ModalDraggable>
    )
}
