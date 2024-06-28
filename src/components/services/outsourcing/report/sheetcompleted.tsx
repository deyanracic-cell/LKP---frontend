import { Button, Form, Select, Space, Spin } from 'antd'
import { IOutsourcingSheetCompletedReportProps } from 'types'
import { ReactComponent as ButtonOkWhiteIcon } from 'icons/button_ok_white.svg'
import { inputContainOption } from 'modules/antd/utils'

const { Option } = Select

export const OutsourcingSheetCompletedReportForm: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    return (
        <>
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

                    <Form.Item
                        name="formats"
                        label="Форматы"
                        rules={[{ required: true, message: '' }]}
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
                        name="stores"
                        label="Магазины"
                        rules={[{ required: true, message: '' }]}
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
                                    props.setCheckStoresValue(fr)
                                    props.form.setFieldsValue({
                                        stores: fr,
                                    })
                                } else {
                                    props.setCheckStoresValue(value)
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
                </Form>
            </Spin>
        </>
    )
}
