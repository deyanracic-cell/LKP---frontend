import { Input, Button, Modal, Select, Typography } from 'antd'
import { inputContainOption } from 'modules/antd/utils'
import React from 'react'
import { UserActionFormPropsType } from 'types'
import './styles.css'

const { Option } = Select
const { Title } = Typography
const { TextArea } = Input

function UserActionForm(props: UserActionFormPropsType) {
    if (props.actionType === 'investigation') {
        return (
            <Modal
                className="Action"
                title="Выяснение причин"
                centered
                visible={props.actionVisible}
                footer={[
                    <Button
                        key="cancel"
                        shape="round"
                        onClick={props.handleButtonClick}
                    >
                        Отмена
                    </Button>,
                    <Button
                        key="ok"
                        type="primary"
                        shape="round"
                        onClick={props.handleButtonClick}
                    >
                        ОК
                    </Button>,
                ]}
                onCancel={props.handleButtonClick}
            >
                <Title level={5}>Применить для</Title>
                <Select
                    className="select-batchParameters"
                    placeholder="Укажите операцию"
                    value={props.batchParameterValue}
                    onChange={(value) => {
                        props.setBatchParameterValue(value)
                    }}
                >
                    {props.batchParameters.map((param) => (
                        // @ts-ignore
                        <Option key={param.id}>{param.value}</Option>
                    ))}
                </Select>
            </Modal>
        )
    } else {
        return (
            <Modal
                className="Action"
                title="Подтвердить/оспорить недопоставку"
                centered
                visible={props.actionVisible}
                footer={[
                    <Button
                        key="cancel"
                        shape="round"
                        onClick={props.handleButtonClick}
                    >
                        Отмена
                    </Button>,
                    <Button
                        key="ok"
                        type="primary"
                        shape="round"
                        onClick={props.handleButtonClick}
                    >
                        ОК
                    </Button>,
                ]}
                //onOk={handleButtonClick}
                onCancel={props.handleButtonClick}
            >
                <Title level={5}>Причина недопоставки</Title>
                <Select
                    className="select-reason"
                    showSearch
                    placeholder="Укажите причину"
                    optionFilterProp="children"
                    filterOption={(input, option) =>
                        inputContainOption(input, option)
                    }
                    filterSort={(optionA, optionB) =>
                        optionA &&
                        optionB &&
                        optionA.children &&
                        optionB.children
                            ? optionA.children
                                  .toString()
                                  .toLowerCase()
                                  .localeCompare(
                                      optionB.children.toString().toLowerCase()
                                  )
                            : 0
                    }
                    value={props.reasonId}
                    onChange={(value) => props.setReasonValue(value)}
                >
                    {props.reasons.map((reason) => (
                        <Option key={reason.id} value={reason.id}>
                            {reason.value}
                        </Option>
                    ))}
                </Select>
                <p />
                <Title level={5}>Комментарий</Title>
                <TextArea
                    rows={3}
                    value={props.commentValue}
                    onChange={(event) => {
                        props.setCommentValue(event.target.value)
                    }}
                />
                <p />
                <Title level={5}>Применить для</Title>
                <Select
                    className="select-batchParameters"
                    placeholder="Укажите операцию"
                    value={props.batchParameterValue}
                    onChange={(value) => {
                        props.setBatchParameterValue(value)
                    }}
                >
                    {props.batchParameters.map((param) => (
                        // @ts-ignore
                        <Option key={param.id}>{param.value}</Option>
                    ))}
                </Select>
            </Modal>
        )
    }
}

export default UserActionForm
