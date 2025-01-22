/* eslint-disable */

import { Modal, Tooltip, Form, Switch, Spin, Select } from "antd"
import { ReactComponent as ModalCloseIcon } from "../../../../icons/cancel-icon.svg"
import "./style.css"
import { ISettingsScheduleDeliveryFormProps } from "types"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TitleModal } from "components/ui/titleModal/titleModal"
const { Option } = Select
export const SettingsScheduleDeliveryForm: React.FC<
    ISettingsScheduleDeliveryFormProps
> = (props: ISettingsScheduleDeliveryFormProps) => {
    return (
        <Modal
            className="modal SettingsScheduleDeliveryForm"
            forceRender
            width={400}
            title={<TitleModal text="Настройки" />}
            open={props.settingsVisible}
            onCancel={() => {
                props.setDefaultParameters()
                props.setSettingsVisible(false)
            }}
            closeIcon={<ModalCloseIcon />}
            footer={
                <div className="SettingsScheduleDeliveryForm__footer">
                    <Tooltip title="Применить" key="ok">
                        <BaseButton
                            text="Применить"
                            onClick={() => props.applyParameters()}
                            type="button"
                        />
                    </Tooltip>
                </div>
            }
        >
            <Spin size="large" spinning={props.loading}>
                <Form
                    labelCol={{ span: 12 }}
                    initialValues={{ temporaryOrRegular: "None" }}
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
                        className="SettingsScheduleDeliveryForm__item"
                        noStyle
                        shouldUpdate={(prevValues, currentValues) =>
                            prevValues.crashByCity !== currentValues.crashByCity
                        }
                    >
                        {({ getFieldValue }) => (
                            <Form.Item
                                name="crashByRegion"
                                label={
                                    <p className="SettingsScheduleDeliveryForm__subtitle">
                                        Разбивать условия по регионам
                                    </p>
                                }
                                rules={[{ required: true, message: "" }]}
                                valuePropName="checked"
                                colon={false}
                            >
                                <Switch
                                    className="switch-crash"
                                    disabled={
                                        getFieldValue("crashByCity")
                                            ? true
                                            : false
                                    }
                                />
                            </Form.Item>
                        )}
                    </Form.Item>

                    <Form.Item
                        className="SettingsScheduleDeliveryForm__item"
                        noStyle
                        shouldUpdate={(prevValues, currentValues) =>
                            prevValues.crashByRegion !==
                            currentValues.crashByRegion
                        }
                    >
                        {({ getFieldValue }) => (
                            <Form.Item
                                name="crashByCity"
                                label={
                                    <p className="SettingsScheduleDeliveryForm__subtitle">
                                        Разбивать условия по городам
                                    </p>
                                }
                                rules={[{ required: true, message: "" }]}
                                valuePropName="checked"
                                colon={false}
                            >
                                <Switch
                                    className="switch-crash"
                                    disabled={
                                        getFieldValue("crashByRegion")
                                            ? true
                                            : false
                                    }
                                />
                            </Form.Item>
                        )}
                    </Form.Item>
                    <Form.Item
                        className="SettingsScheduleDeliveryForm__item"
                        name="temporaryOrRegular"
                        label={
                            <p className="SettingsScheduleDeliveryForm__subtitle">
                                Отображать
                            </p>
                        }
                        rules={[{ required: true, message: "" }]}
                        // valuePropName="checked"
                        colon={false}
                    >
                        <Select size="small">
                            <Option key="None" value="None">
                                Все графики
                            </Option>
                            <Option key="regular" value="R">
                                Только регулярные
                            </Option>
                            <Option key="temporary" value="T">
                                Только временные
                            </Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Spin>
        </Modal>
    )
}
