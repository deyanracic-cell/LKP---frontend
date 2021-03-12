import { Drawer, Form, Button, Col, Row, DatePicker } from 'antd'
import locale from 'antd/es/date-picker/locale/ru_RU'
import React from 'react'
import { ParametersPenaltyRegistryFormPropsType } from 'types'

function ParametersPenaltyRegistryForm(
    props: ParametersPenaltyRegistryFormPropsType
) {
    return (
        <Drawer
            title="Параметры"
            width={560}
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
                    period: [
                        props.period.startDate.moment,
                        props.period.endDate.moment,
                    ],
                }}
            >
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item name="period" label="Период">
                            <DatePicker.RangePicker
                                picker="month"
                                style={{ width: '100%' }}
                                format="DD.MM.YYYY"
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) =>
                                    trigger.parentElement
                                }
                                onChange={props.datePickerOnChangeHandler}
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

export default ParametersPenaltyRegistryForm
