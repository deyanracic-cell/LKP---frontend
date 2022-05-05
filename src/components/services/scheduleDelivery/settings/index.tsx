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
                labelCol={{ span: 15 }}
                form={props.form}
                layout="horizontal"
                size="large"
                hideRequiredMark
            >
                <Form.Item
                    name="crashByRegion"
                    label={<span>Отображать магазины <br/> в разрезе регионов</span>}
                    rules={[{ required: true, message: '' }]}
                    valuePropName="checked"
                >
                    <Switch
                        defaultChecked={props.settingsData.crashByRegion}
                        // size="default"
                    />
                </Form.Item>
            </Form>
            </Spin>
        </Modal>
    )
}
