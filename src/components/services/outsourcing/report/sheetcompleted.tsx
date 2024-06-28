import { Button, Checkbox, DatePicker, Form, Select, Space, Spin } from 'antd'
import { IOutsourcingSheetCompletedReportProps } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { inputContainOption } from 'modules/antd/utils'
import locale from "antd/es/date-picker/locale/ru_RU";
import "./styles.css";

const { Option } = Select

export const OutsourcingSheetCompletedReportForm: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    return (
        <div className="report-page">
        
            <Spin size="large" spinning={props.loading}>
                <h3>Лист учета оказанных услуг</h3>
                <Form form={props.form} layout="horizontal" size="small">
                    <Form.Item>
                        <Button
                            className="primary"
                            disabled={props.loading}
                            key={'generateReport'}
                            onClick={() => props.generateReport()}
                        >
                            <Space>
                                <ButtonOkWhiteIcon />
                                Сформировать
                            </Space>
                        </Button>
                    </Form.Item>

                    <Form.Item name="period" label="Период">
                        <DatePicker.RangePicker
                            className="range-picker"
                            format="DD.MM.YYYY"
                            locale={locale}
                            // @ts-ignore
                            getPopupContainer={(trigger) => trigger.parentElement}
                        />
                    </Form.Item>

                    <Form.Item
                        name="formats"
                        label="Форматы"
                        // rules={[{e required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите форматы"
                            optionFilterProp="children"
                            filterOption={(input: string, option: any) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: any) => {
                                props.setFormatsParamsValue(value)
                            }}
                            allowClear={true}
                        >
                            {props.stateCommon.availableFormats.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id
                                        ? param.value
                                        : 'Формат не настроен'}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="checkStores"
                        label="Магазины"
                    >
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
                                    let fr = props.stateCommon.filterStores.map(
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
                    <Form.Item
                        name="separate"
                        label="Разделять"
                        valuePropName="checked"
                    >
                        <Checkbox onChange={(value ) => {
                                props.form.setFieldsValue(value)
                            }}></Checkbox>
                    </Form.Item>
                </Form>
            </Spin>
            </div>
    )
}
