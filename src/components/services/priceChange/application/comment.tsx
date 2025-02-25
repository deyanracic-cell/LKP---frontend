import React from "react"
import { Form, Input } from "antd"
import { ICommentProps } from "types"
import "./styles.css"
import { ModalDraggable } from "containers/main/draggableModal"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ReactComponent as ModalCloseIcon } from "icons/cancel-icon.svg"
import { Space } from "antd/lib"
import { TitleModal } from "components/ui/titleModal/titleModal"

const { TextArea } = Input

export const CommentComponent: React.FC<ICommentProps> = (
    props: ICommentProps
) => {
    return (
        <ModalDraggable
            className="modal"
            width="calc(50vw)"
            centered
            keyboard
            maskClosable={false}
            getContainer={false}
            title={<TitleModal text="Коментарий" />}
            open={props.visible}
            closeIcon={<ModalCloseIcon />}
            onCancel={props.closeModal}
            footer={
                <Space>
                    <ButtonDashed
                        text="Отмена"
                        onClick={props.closeModal}
                        key="cancel"
                    />
                    <BaseButton
                        type="button"
                        text="Записать и закрыть"
                        onClick={() => {
                            props.applyParameters()
                        }}
                        key="save"
                    />
                </Space>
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
