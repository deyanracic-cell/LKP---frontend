import {Drawer, Form, Button, Col, Row, Input, Select, DatePicker} from 'antd';
import locale from 'antd/es/date-picker/locale/ru_RU';

const {Option} = Select;

function ParametersForm(props: any) {
    console.log(props.currentSupplier)
    return (
        <Drawer
            title="Параметры"
            width={520}
            onClose={() => {
                props.setParametersVisible(false)
            }}
            visible={props.parametersVisible}
            bodyStyle={{paddingBottom: 80}}
        >
            <Form layout="vertical" hideRequiredMark>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="supplier"
                            label="Контрагент"
                            rules={[{required: true, message: 'Укажите контрагента'}]}
                        >
                            <Select
                                placeholder="Укажите контрагента"
                                value={props.currentSupplier.id}
                                onChange={(value) => {props.changeCurrentSupplier(value)}}
                            >
                                {props.suppliers.map(
                                    // @ts-ignore
                                    param => (
                                        // @ts-ignore
                                        <Option key={param.id}>{param.value}</Option>
                                    ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="status"
                            label="Статус заказа"
                            rules={[{required: true, message: 'Укажите статус заказа'}]}
                        >
                            <Select
                                placeholder="Укажите статус заказа"
                            >

                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            name="dateTime"
                            label="Период поступления"
                            //rules={[{required: true, message: 'Укажите период поступления'}]}
                        >
                            <DatePicker.RangePicker
                                style={{width: '100%'}}
                                format='YYYY.MM.DD'
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={trigger => trigger.parentElement}
                            />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </Drawer>
    );
}

export default ParametersForm;