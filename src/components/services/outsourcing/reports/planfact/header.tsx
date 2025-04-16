/* eslint-disable */

import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { PageHeader } from "@ant-design/pro-layout"
import locale from "antd/es/date-picker/locale/ru_RU"
import { inputContainOption } from "modules/antd/utils"
import { IOutsourcingPlanFactReportProps } from "types"
import { Col, DatePicker, Form, Row, Select } from "antd"
import "./styles.css"
import { useNavigate } from "react-router-dom"

const { Option } = Select

export const OutsourcingPlanFactReportHeader: React.FC<
    IOutsourcingPlanFactReportProps
> = (props: IOutsourcingPlanFactReportProps) => {
    const navigate = useNavigate()
    return (
        <div className="OutsourcingPlanFactReportHeader">
            <PageHeader
                className="outsourcing-page-header OutsourcingPlanFactReportHeader__header"
                backIcon={false}
                title={<TitlePage title="План-факт" />}
                subTitle={null}
                extra={[
                    <BaseButton
                        type="button"
                        text="Сформировать"
                        disabled={props.loading}
                        key="generateReport"
                        onClick={() => {
                            props.generateReport()
                        }}
                    />,
                    <BaseButton
                        type="button"
                        text="Назад"
                        disabled={props.loading}
                        key="linkReport"
                        onClick={() => {
                            return navigate(-1)
                        }}
                    />,
                ]}
            />
            <Row className="OutsourcingPlanFactReportHeader__row">
                <Col span={11}>
                    <Form.Item
                        name="period"
                        label={
                            <p className="OutsourcingPlanFactReportHeader__itemTitle">
                                Период
                            </p>
                        }
                    >
                        <DatePicker.RangePicker
                            className="range-picker OutsourcingPlanFactReportHeader__rangePicker"
                            format="DD.MM.YYYY"
                            locale={locale}
                            // @ts-ignore
                            getPopupContainer={(trigger) => {
                                return trigger.parentElement
                            }}
                        />
                    </Form.Item>
                </Col>
                <Col span={11}>
                    <Form.Item
                        name="workTypes"
                        label={
                            <p className="OutsourcingPlanFactReportHeader__itemTitle">
                                Виды работ
                            </p>
                        }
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
                                        : "Типы работ отстутствуют"}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col>
            </Row>

            {/* <Col span={11} style={{ marginLeft: '10px' }}>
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
                            {props.stateCommon.filterStores.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.value}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col> */}
        </div>
    )
}
