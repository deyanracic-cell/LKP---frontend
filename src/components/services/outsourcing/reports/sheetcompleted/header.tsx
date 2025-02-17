/* eslint-disable */

import { Checkbox, Col, DatePicker, Form, Row, Select } from "antd"
import { IOutsourcingSheetCompletedReportProps } from "types"
import { inputContainOption } from "modules/antd/utils"
import locale from "antd/es/date-picker/locale/ru_RU"
import { PageHeader } from "@ant-design/pro-layout"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import "./styles.css"
const { Option } = Select

export const OutsourcingSheetCompletedReportHeader: React.FC<
    IOutsourcingSheetCompletedReportProps
> = (props: IOutsourcingSheetCompletedReportProps) => {
    return (
        <div className="OutsourcingSheetCompletedReportHeader">
            <PageHeader
                className="outsourcing-page-header"
                backIcon={false}
                title={<TitlePage title="Лист учета оказанных услуг" />}
                subTitle={null}
                extra={[
                    <BaseButton
                        type="button"
                        text="Сформировать"
                        disabled={props.loading}
                        key="generateReport"
                        onClick={() => props.generateReport()}
                    />,
                ]}
            />
            <div className="OutsourcingSheetCompletedReportHeader__filter">
                <Row className="OutsourcingSheetCompletedReportHeader__row">
                    <Col span={11}>
                        <Form.Item
                            name="period"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
                                    Период
                                </p>
                            }
                        >
                            <DatePicker.RangePicker
                                className="range-picker OutsourcingSheetCompletedReportHeader__rangePicker"
                                format="DD.MM.YYYY"
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) =>
                                    trigger.parentElement
                                }
                            />
                        </Form.Item>
                    </Col>
                    <Col span={11}>
                        <Form.Item
                            name="separate"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
                                    Разделять по
                                    <br /> подразделениям
                                </p>
                            }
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

                <Row className="OutsourcingSheetCompletedReportHeader__row">
                    <Col span={11}>
                        <Form.Item
                            name="workTypes"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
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
                    <Col span={11}>
                        <Form.Item
                            name="checkStores"
                            label={
                                <p className="OutsourcingSheetCompletedReportHeader__itemTitle">
                                    Магазины
                                </p>
                            }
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
                                    if (value.includes("all")) {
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
                    </Col>
                </Row>
            </div>
        </div>
    )
}
