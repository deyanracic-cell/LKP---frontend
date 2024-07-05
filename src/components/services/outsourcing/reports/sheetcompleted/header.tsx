import {
    Button,
    Checkbox,
    Col,
    DatePicker,
    Form,
    Row,
    Select,
    Space,
} from 'antd'
import { IOutsourcingSheetCompletedReportProps } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { inputContainOption } from 'modules/antd/utils'
import locale from 'antd/es/date-picker/locale/ru_RU'
import { PageHeader } from '@ant-design/pro-layout'

const { Option } = Select

export const OutsourcingSheetCompletedReportHeader: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    return (
        <>
            <PageHeader
                className="outsourcing-page-header"
                backIcon={false}
                title="ЛИСТ УЧЕТА ОКАЗАННЫХ УСЛУГ"
                subTitle={[
                    <Space key="outsourcing-header-subtitle">
                        <>
                            <Button
                                className="green"
                                disabled={props.loading}
                                key={'generateReport'}
                                onClick={() => props.generateReport()}
                            >
                                <Space>
                                    <ButtonOkWhiteIcon />
                                    Сформировать
                                </Space>
                            </Button>
                        </>
                    </Space>,
                ]}
            />
            <Row style={{ width: '100%', marginTop: '10px' }}>
                <Col>
                    <Form.Item name="period" label="Период">
                        <DatePicker.RangePicker
                            className="range-picker"
                            format="DD.MM.YYYY"
                            locale={locale}
                            // @ts-ignore
                            getPopupContainer={(trigger) =>
                                trigger.parentElement
                            }
                        />
                    </Form.Item>
                </Col>
                <Col style={{ marginLeft: '10px' }}>
                    <Form.Item
                        name="separate"
                        label="Разделять по подразделениям"
                        valuePropName="checked"
                    >
                        <Checkbox
                            onChange={(value) => {
                                props.form.setFieldsValue(value)
                            }}
                        ></Checkbox>
                    </Form.Item>
                </Col>
            </Row>

            <Row style={{ width: '100%', marginTop: '-10px' }}>
                <Col span={12}>
                    <Form.Item
                        name="workTypes"
                        label="Виды работ"
                        // rules={[{e required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите типы работ"
                            optionFilterProp="children"
                            filterOption={(input: string, option: any) =>
                                inputContainOption(input, option)
                            }
                            allowClear={true}
                        >
                            {props.workTypes?.map((param) => (
                                <Option key={param.guid} value={param.guid}>
                                    {param.guid
                                        ? param.name
                                        : 'Типы работ отстутствуют'}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col>
                <Col span={11} style={{ marginLeft: '10px' }}>
                    <Form.Item name="checkStores" label="Магазины">
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите магазины"
                            optionFilterProp="children"
                            allowClear={true}
                            filterOption={(input: string, option: any) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string | string[]) => {
                                if (value.includes('all')) {
                                    const fr =
                                        props.stateCommon.filterStores.map(
                                            (param) => param.id
                                        )
                                    props.form.setFieldsValue({
                                        stores: fr,
                                    })
                                } else {
                                    props.form.setFieldsValue({
                                        stores: value,
                                    })
                                }
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать все
                            </Option>
                            {props.stateCommon.filterStores.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.value}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col>
            </Row>
        </>
    )
}
