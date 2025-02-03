/* eslint-disable */

import { Col, DatePicker, Form, Row, Select, Space } from "antd"
import { IOutsourcingWorkRatingCompletedReportProps } from "types"
import { inputContainOption } from "modules/antd/utils"
import locale from "antd/es/date-picker/locale/ru_RU"
import { PageHeader } from "@ant-design/pro-layout"
import "./styles.css"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import "./styles.css"

const { Option } = Select

export const OutsourcingWorkRatingReportHeader: React.FC<
    IOutsourcingWorkRatingCompletedReportProps
> = (props) => {
    return (
        <div className="OutsourcingWorkRatingReportHeader">
            <PageHeader
                className="outsourcing-page-header OutsourcingWorkRatingReportHeader__header"
                backIcon={false}
                title={<TitlePage title="Оценка качества работ" />}
                subTitle={null}
                extra={[
                    <BaseButton
                        text="Сформировать"
                        type="button"
                        disabled={props.loading}
                        key="generateReport"
                        onClick={() => props.generateReport()}
                    />,
                ]}
            />

            <Row className="OutsourcingWorkRatingReportHeader__row">
                <Col span={11}>
                    <Form.Item
                        name="period"
                        label={
                            <p className="OutsourcingWorkRatingReportHeader__itemTitle">
                                Период
                            </p>
                        }
                    >
                        <DatePicker.RangePicker
                            className="range-picker range-picker_w100"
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
                        name="workEmployees"
                        label={
                            <p className="OutsourcingWorkRatingReportHeader__itemTitle">
                                Сотрудники
                            </p>
                        }
                        // rules={[{required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите сотрудников"
                            optionFilterProp="children"
                            filterOption={(input: string, option: any) =>
                                inputContainOption(input, option)
                            }
                            allowClear={true}
                        >
                            {props.employees?.map((employee) => (
                                <Option
                                    key={employee.employeeGuid}
                                    // value={employee.employee}
                                    value={employee.employeeGuid}
                                >
                                    {employee.employeeGuid
                                        ? employee.employee
                                        : "Не выбраны сотрудники"}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col>
                <Col span={11}>
                    <Form.Item
                        name="workTypes"
                        label={
                            <p className="OutsourcingWorkRatingReportHeader__itemTitle">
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
                            <p className="OutsourcingWorkRatingReportHeader__itemTitle">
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
    )
}
