import { FC } from "react"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { Col, DatePicker, Form, FormInstance, Row, Select } from "antd"
import locale from "antd/es/date-picker/locale/ru_RU"
import { PageHeader } from "@ant-design/pro-layout"
import { DefaultOptionType } from "antd/lib/select"
import { IOutsourcingApplicationReportForm, IOutsourcingTypeWorks } from "types"
import { inputContainOption } from "modules/antd/utils"
import { TitlePage } from "components/ui/titlePage/titlePage"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { IRootState } from "redux/reducers/state"
import "./styles.css"

const { Option } = Select

export interface IOutsourcingApplicationReportHeaderProps {
    form: FormInstance<IOutsourcingApplicationReportForm>
    isDisabled: boolean
    workTypes: IOutsourcingTypeWorks[]
    generateReport: () => void
}

export const OutsourcingApplicationReportHeader: FC<
    IOutsourcingApplicationReportHeaderProps
> = ({ form, isDisabled, workTypes, generateReport }) => {
    const navigate = useNavigate()
    const stateCommon = useSelector((state: IRootState) => {
        return state.common
    })

    return (
        <div className="OutsourcingApplicationReportHeader">
            <PageHeader
                backIcon={false}
                title={<TitlePage title="Заявки" />}
                subTitle={null}
                extra={[
                    <BaseButton
                        type="button"
                        text="Сформировать"
                        disabled={isDisabled}
                        key="generateReport"
                        onClick={generateReport}
                    />,
                    <BaseButton
                        type="button"
                        text="Назад"
                        disabled={isDisabled}
                        key="linkReport"
                        onClick={() => navigate(-1)}
                    />,
                ]}
            />
            <div className="OutsourcingApplicationReportHeader__filter">
                <Row className="OutsourcingApplicationReportHeader__row">
                    <Col span={11}>
                        <Form.Item
                            name="period"
                            label={
                                <p className="OutsourcingApplicationReportHeader__itemTitle">
                                    Период
                                </p>
                            }
                        >
                            <DatePicker.RangePicker
                                className="range-picker OutsourcingApplicationReportHeader__rangePicker"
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
                            name="checkStores"
                            label={
                                <p className="OutsourcingApplicationReportHeader__itemTitle">
                                    Магазины
                                </p>
                            }
                        >
                            <Select
                                mode="multiple"
                                maxTagCount="responsive"
                                placeholder="Укажите магазины"
                                optionFilterProp="children"
                                allowClear
                                filterOption={(
                                    input: string,
                                    option: DefaultOptionType | undefined
                                ) => inputContainOption(input, option)}
                                onChange={(value: string[]) =>
                                    form.setFieldsValue({ checkStores: value })
                                }
                            >
                                {stateCommon.filterStores.map((param) => (
                                    <Option key={param.id} value={param.id}>
                                        {param.value}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>

                <Row className="OutsourcingApplicationReportHeader__row">
                    <Col span={11}>
                        <Form.Item
                            name="workTypes"
                            label={
                                <p className="OutsourcingApplicationReportHeader__itemTitle">
                                    Виды работ
                                </p>
                            }
                        >
                            <Select
                                mode="multiple"
                                maxTagCount="responsive"
                                placeholder="Укажите типы работ"
                                optionFilterProp="children"
                                filterOption={(
                                    input: string,
                                    option: DefaultOptionType | undefined
                                ) => inputContainOption(input, option)}
                                allowClear
                            >
                                {workTypes?.map((param) => (
                                    <Option key={param.guid} value={param.guid}>
                                        {param.guid
                                            ? param.name
                                            : "Типы работ отстутствуют"}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={11} />
                </Row>
            </div>
        </div>
    )
}
