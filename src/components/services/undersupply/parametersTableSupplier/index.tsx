/* eslint-disable */

import React from "react"
import { Modal, Tooltip, Select, DatePicker, Form } from "antd"
import "./style.css"
import locale from "antd/es/date-picker/locale/ru_RU"
import { DateFormat, ParametersTableSupplierFormPropsType } from "types"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { ReactComponent as CloseIcon } from "../../../../icons/cancel-icon.svg"

const { Option } = Select

export const ParametersTableSupplierForm: React.FC<
    ParametersTableSupplierFormPropsType
> = (props) => {
    return (
        <Modal
            className="modal ParametersTableSupplierForm"
            forceRender
            title={<TitleModal text="Отборы" />}
            open={props.parametersVisible}
            closeIcon={<CloseIcon />}
            onCancel={() => {
                props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            footer={
                <Tooltip title="Применить фильтры" key="ok">
                    {/* <Button
                      className="button-ok"
                      icon={<ButtonOkIcon />}
                      ghost={true}
                      shape="circle"
                      onClick={() => {
                          props.applyParameters()
                          props.setParametersVisible(false)
                      }}
                  /> */}
                    <BaseButton
                        text="Применить фильтры"
                        type="button"
                        onClick={() => {
                            props.applyParameters()
                            props.setParametersVisible(false)
                        }}
                    />
                </Tooltip>
            }
        >
            <Form
                className="ParametersTableSupplierForm__form"
                labelCol={{ span: 5 }}
                form={props.form}
                layout="vertical"
                size="small"
                hideRequiredMark
                initialValues={{
                    status: props.status.id,
                    period: [
                        props.period.startDate.dayjs,
                        props.period.endDate.dayjs,
                    ],
                }}
            >
                <Form.Item
                    className="ParametersTableSupplierForm__form-item"
                    //   labelCol={{ span: 24 }}
                    //   wrapperCol={{ span: 24 }}
                    //   layout="vertical"
                    name="status"
                    label={
                        <p className="ParametersTableSupplierForm__subtitle">
                            Статус заказа
                            <span className="required_orange">*</span>
                        </p>
                    }
                    rules={[
                        {
                            required: true,
                            message: "Укажите статус заказа",
                        },
                    ]}
                >
                    <Select
                        className="ParametersTableSupplierForm__select"
                        placeholder="Укажите статус заказа"
                        onChange={(value: string, optionData: any) => {
                            if ("children" in optionData) {
                                props.setNewStatus({
                                    id: value,
                                    value: optionData.children,
                                })
                            }
                        }}
                    >
                        {props.statusList.map((param) => (
                            <Option key={param.id} value={param.id}>
                                {param.value}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item
                    className="ParametersTableSupplierForm__form-item"
                    name="period"
                    label={
                        <p className="ParametersTableSupplierForm__subtitle">
                            Период
                        </p>
                    }
                >
                    <DatePicker.RangePicker
                        className="range-picker ParametersTableSupplierForm__range-picker"
                        format={DateFormat.toStringDDDot}
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={props.datePickerOnChangeHandler}
                    />
                </Form.Item>
            </Form>
        </Modal>
    )
}
