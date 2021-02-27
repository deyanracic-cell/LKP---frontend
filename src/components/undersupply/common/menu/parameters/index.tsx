import { Drawer, Form, Button, Col, Row, Select, DatePicker } from 'antd'
import locale from 'antd/es/date-picker/locale/ru_RU'
import React from 'react'
import { ParametersFormPropsType } from 'types'

const { Option } = Select

function ParametersForm(props: ParametersFormPropsType) {
    return (
        <Drawer
            title="Параметры"
            width={520}
            onClose={() => {
                props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            visible={props.parametersVisible}
            bodyStyle={{ paddingBottom: 80 }}
        >
            <Form
                form={props.form}
                layout="vertical"
                hideRequiredMark
                initialValues={{
                    supplier: props.currentSupplier.id,
                    status: props.status.id,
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
                        <Form.Item name="dateTime" label="Период поступления">
                            <DatePicker.RangePicker
                                style={{ width: '100%' }}
                                format="YYYY.MM.DD"
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) =>
                                    trigger.parentElement
                                }
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <div style={{ textAlign: 'right' }}>
                            <Button
                                onClick={() => {
                                    props.setParametersVisible(false)
                                    props.setDefaultParameters()
                                }}
                                style={{ marginRight: 8 }}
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

export default ParametersForm
