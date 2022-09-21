import { Modal, Button, Tooltip, Form, Space, Switch, Spin } from 'antd'
import { ReactComponent as ButtonOkIcon } from 'icons/button_ok.svg'
import './style.css'
import { ISettingsScheduleDeliveryFormProps } from 'types'


export const SettingsScheduleDeliveryForm: React.FC<
ISettingsScheduleDeliveryFormProps
> = (props:ISettingsScheduleDeliveryFormProps) => {
    return (
        <Modal
            className="modal"
            forceRender 
            width={300}
            title={
                <Space>
                    НАСТРОЙКИ
                    <Tooltip title="Применить" key="ok">
                        <Button
                            className="button-ok"
                            icon={<ButtonOkIcon />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.applyParameters()
                            }}
                        />
                    </Tooltip>
                </Space>
            }
            visible={props.settingsVisible}
            onCancel={() => {
                props.setDefaultParameters()
                props.setSettingsVisible(false)
            }}
            footer={null}
        >
        <Spin size="large" spinning={props.loading}>
            <Form
                labelCol={{ span: 18 }}
                form={props.form}
                layout="horizontal"
                size="large"
                hideRequiredMark
                labelAlign="left"
                labelWrap
                wrapperCol={{
                  flex: 1,
                }}
            >
                <Form.Item
                    name="crashByRegion"
                    label='Разбивать условия по регионам'
                    rules={[{ required: true, message: '' }]}
                    valuePropName="checked"
                    colon={false}
                >
                    <Switch
                    className="switch-crash"
                    onChange={(checked: boolean) => props.onChangeSwitch(checked, 'crashByRegion')}
                    disabled={props.disabledRegion}
                    defaultChecked={props.settingsData.crashByRegion}
                        // size="default"
                    />
                </Form.Item>
                <Form.Item
                    name="crashByCity"
                    label='Разбивать условия по городам'
                    rules={[{ required: true, message: '' }]}
                    valuePropName="checked"
                    colon={false}
                >
                    <Switch
                    className="switch-crash"
                    onChange={(checked: boolean) => props.onChangeSwitch(checked, 'crashByCity')}
                    disabled={props.disabledCity}
                    defaultChecked={props.settingsData.crashByCity}
                        // size="default"
                    />
                </Form.Item>
            </Form>
            </Spin>
        </Modal>
    )
}
