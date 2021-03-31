import { Drawer, Form, Button, Col, Row, Select, DatePicker } from 'antd'
import locale from 'antd/es/date-picker/locale/ru_RU'
import React from 'react'
import { ParametersTableSupplierFormPropsType } from 'types'
import './styles.css'

const { Option } = Select

function TableSupplierParametersForm(
    props: ParametersTableSupplierFormPropsType
) {
    return (
        <Drawer
            title="Параметры"
            width={'25%'}
            onClose={() => {
                props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            visible={props.parametersVisible}
        >
            <Form
                form={props.form}
                layout="vertical"
                hideRequiredMark
                initialValues={{
                    supplier: props.currentSupplier.id,
                    status: props.status.id,
                    period: [
                        props.period.startDate.moment,
                        props.period.endDate.moment,
                    ],
                }}
            >
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="supplier"
                            label="Контрагент"
                            rules={[
                                {
                                    required: true,
                                    message: 'Укажите контрагента',
                                },
                            ]}
                        >
                            <Select
                                placeholder="Укажите контрагента"
                                onChange={(value, optionData) => {
                                    if ('children' in optionData) {
                                        // @ts-ignore
                                        props.setNewSupplier({
                                            // @ts-ignore
                                            id: value,
                                            value: optionData.children,
                                        })
                                    }
                                }}
                            >
                                {props.suppliers.map((param) => (
                                    <Option key={param.id} value={param.id}>
                                        {param.value}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={12}>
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
                                onChange={(value, optionData) => {
                                    if ('children' in optionData) {
                                        // @ts-ignore
                                        props.setNewStatus({
                                            // @ts-ignore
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
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item name="period" label="Период поступления">
                            <DatePicker.RangePicker
                                className="range-picker"
                                format="DD.MM.YYYY"
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) =>
                                    trigger.parentElement
                                }
                                onChange={props.datePickerOnChangeHandler}
                                //defaultValue={props.period}
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <div className="div-button">
                            <Button
                                className="button-cancel"
                                onClick={() => {
                                    props.setParametersVisible(false)
                                    props.setDefaultParameters()
                                }}
                            >
                                Закрыть
                            </Button>
                            <Button
                                onClick={() => {
                                    props.applyParameters()
                                    props.setParametersVisible(false)
                                }}
                                type="primary"
                            >
                                Применить
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Form>
        </Drawer>
    )
}

export default TableSupplierParametersForm
