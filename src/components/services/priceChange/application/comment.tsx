import React from 'react';

import { Form, Input } from 'antd';
import { Space } from 'antd/lib';
import { BaseButton } from 'components/ui/BaseButton/BaseButton';
import { ButtonDashed } from 'components/ui/buttonDashed/buttonDashed';
import { TitleModal } from 'components/ui/titleModal/titleModal';
import { ReactComponent as ModalCloseIcon } from 'icons/cancel.svg';
import { ICommentProps } from 'types';

import { ModalDraggable } from 'containers/main/draggableModal';

import './styles.css';

const { TextArea } = Input;

export const CommentComponent: React.FC<ICommentProps> = (props: ICommentProps) => {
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
                    <ButtonDashed text="Отмена" onClick={props.closeModal} key="cancel" />
                    <BaseButton
                        type="button"
                        text="Записать и закрыть"
                        onClick={() => {
                            props.applyParameters();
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
    );
};
