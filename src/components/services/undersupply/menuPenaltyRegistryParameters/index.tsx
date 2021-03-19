import { Drawer, Form, Button, Col, Row, DatePicker } from 'antd'
import locale from 'antd/es/date-picker/locale/ru_RU'
import React from 'react'
import { ParametersPenaltyRegistryFormPropsType } from 'types'
import './styles.css'

function ParametersPenaltyRegistryForm(
    props: ParametersPenaltyRegistryFormPropsType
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
                                className="range-picker"
                                picker="month"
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

export default ParametersPenaltyRegistryForm
