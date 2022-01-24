import React from 'react'
import { Modal, Button, Tooltip, Select, DatePicker, Form } from 'antd'
import { ReactComponent as ButtonOkIcon } from 'icons/button_ok.svg'
import './style.css'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { ParametersTableSupplierFormPropsType } from 'types'

const { Option } = Select

function ParametersTableSupplierForm(
    props: ParametersTableSupplierFormPropsType
) {
    return (
        <Modal
            className="modal"
            title={
                <div>
                    ОТБОРЫ
                    <Tooltip title="Применить" key="ok">
                        <Button
                            className="button-ok"
                            icon={<ButtonOkIcon />}
                            ghost={true}
                            shape="circle"
                            onClick={() => {
                                props.applyParameters()
                                props.setParametersVisible(false)
                            }}
                        />
                    </Tooltip>
                </div>
            }
            visible={props.parametersVisible}
            onCancel={() => {
                props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            footer={null}
        >
            <Form
                labelCol={{ span: 5 }}
                form={props.form}
                layout="horizontal"
                size="small"
                hideRequiredMark
                initialValues={{
                    status: props.status.id,
                    period: [
                        props.period.startDate.moment,
                        props.period.endDate.moment,
                    ],
                }}
            >
                <Form.Item
                    name="status"
                    label="Статус заказа"
                    rules={[
                        {
                            required: true,
                            message: 'Укажите статус заказа',
                        },
                    ]}
                >
                    <Select
                        placeholder="Укажите статус заказа"
                        onChange={(
                            value: string,
                            optionData: any
                            // {
                            //     key: string
                            //     value: string
                            //     children: string
                            // }
                        ) => {
                            if ('children' in optionData) {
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

                <Form.Item name="period" label="Период">
                    <DatePicker.RangePicker
                        className="range-picker"
                        format="DD.MM.YYYY"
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

export default ParametersTableSupplierForm
