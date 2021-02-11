import {Input, Button, Modal, Select, Typography} from 'antd';
import React from 'react';

const {Option} = Select;
const {Title} = Typography;
const {TextArea} = Input;

function UserActionForm(props: any) {
    if (props.actionType === 'investigation') {
        return <Modal
            className="Action"
            title="*Заголовок*"
            centered
            visible={props.actionVisible}
            footer={[
                <Button key="cancel" shape="round" onClick={props.handleButtonClick}>
                    Отмена
                </Button>,
                <Button key="ok" type="primary" shape="round" onClick={props.handleButtonClick}>
                    ОК
                </Button>
            ]}
            onCancel={props.handleButtonClick}
        >
            <Title level={5}>Применить для</Title>
            <Select
                style={{width: '60%'}}
                placeholder="Укажите операцию"
                value={props.batchParameterValue}
                onChange={(value) => {
                    // @ts-ignore
                    setBatchParameterValue(value)
                }}
            >
                {props.batchParameters.map(
                    // @ts-ignore
                    param => (
                        // @ts-ignore
                        <Option key={param.id}>{param.value}</Option>
                    ))}
            </Select>
        </Modal>
    } else {
        return <Modal
            className="Action"
            title="*Заголовок*"
            centered
            visible={props.actionVisible}
            footer={[
                <Button key="cancel" shape="round" onClick={props.handleButtonClick}>
                    Отмена
                </Button>,
                <Button key="ok" type="primary" shape="round" onClick={props.handleButtonClick}>
                    ОК
                </Button>
            ]}
            //onOk={handleButtonClick}
            onCancel={props.handleButtonClick}
        >
            <Title level={5}>Причина недопоставки</Title>
            <Select
                showSearch
                style={{width: '100%'}}
                placeholder="Укажите причину"
                optionFilterProp="children"
                filterOption={(input, option) =>
                    // @ts-ignore
                    option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                }
                filterSort={(optionA, optionB) =>
                    optionA.children.toLowerCase().localeCompare(optionB.children.toLowerCase())
                }
                value={props.reasonId}
                onChange={(value) => {
                    // @ts-ignore
                    props.setReasonValue(value)
                }}
            >
                {props.reasons.map(
                    // @ts-ignore
                    reason => (
                        // @ts-ignore
                        <Option key={reason.id}>{reason.value}</Option>
                    ))}
            </Select>
            <p/>
            <Title level={5}>Комментарий</Title>
            <TextArea
                rows={3}
                value={props.commentValue}
                onChange={(event) => {
                    props.setCommentValue(event.target.value)
                }}
            />
            <p/>
            <Title level={5}>Применить для</Title>
            <Select
                style={{width: '60%'}}
                placeholder="Укажите операцию"
                value={props.batchParameterValue}
                onChange={(value) => {
                    // @ts-ignore
                    props.setBatchParameterValue(value)
                }}
            >
                {props.batchParameters.map(
                    // @ts-ignore
                    param => (
                        // @ts-ignore
                       <Option key={param.id}>{param.value}</Option>
                    ))}
            </Select>
        </Modal>
    }
}

export default UserActionForm
