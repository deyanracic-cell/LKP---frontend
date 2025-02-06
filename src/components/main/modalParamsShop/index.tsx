/* eslint-disable */

import { Modal, Tooltip, Select, Form, FormInstance, DatePicker } from "antd"
import { ICommon, IPeriodString } from "types"
import { inputContainOption } from "modules/antd/utils"
import locale from "antd/es/date-picker/locale/ru_RU"
import { Spin } from "antd/lib"
import "./style.css"
import { IOutsourcingEmployeesTableRow } from "api/outsourcing/types"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ReactComponent as ModalCloseIcon } from "../../../icons/cancel-icon.svg"

const { Option } = Select

interface Props {
    form: FormInstance<any>
    parametersVisible: boolean
    isLoadingEmployees: boolean
    listEmployees: IOutsourcingEmployeesTableRow[]
    setEmployeesValues: React.Dispatch<React.SetStateAction<string[]>>
    periodVisible: boolean
    setParametersVisible: (visible: boolean) => void
    applyParameters: () => void
    setDefaultParameters: () => void
    period: IPeriodString
    datePickerOnChangeHandler: (date: any, dateString: string[]) => void
    stateCommon: ICommon
    formatsParamsValue: any
    setFormatsParamsValue: (value: any) => void
    citiesParamsValue: any
    setCitiesParamsValue: (value: any) => void
    setCheckStoresValue: (value: any) => void
}

export const ModalParamsShopsComponent: React.FC<Props> = (props) => {
    return (
        <Modal
            forceRender
            className="modal ModalParamsShopsComponent"
            title={<TitleModal text="Фильтры" />}
            open={props.parametersVisible}
            onCancel={() => {
                // props.setParametersVisible(false)
                props.setDefaultParameters()
            }}
            closeIcon={<ModalCloseIcon />}
            footer={
                <div className="ModalParamsShopsComponent__footer">
                    <Tooltip title="Применить" key="ok">
                        <BaseButton
                            text="Применить"
                            onClick={() => props.applyParameters()}
                            type="button"
                        />
                    </Tooltip>
                </div>
            }
        >
            <Form
                className="ModalParamsShopsComponent__form"
                labelCol={{ span: 5 }}
                form={props.form}
                layout="horizontal"
                size="small"
                requiredMark
                // initialValues={{
                //   period: [dayjs(props.period.startDate, DateFormat.toStringDD), dayjs(props.period.endDate, DateFormat.toStringDD)],
                //   formats: props.formatsParamsValue
                //     ? props.formatsParamsValue
                //     : props.stateCommon.availableFormats.map((param) => param.id),
                //   cities: props.citiesParamsValue
                //     ? props.citiesParamsValue
                //     : props.stateCommon.availableCities.map((param) => param.id),
                // }}
            >
                <Spin
                    size="small"
                    spinning={
                        props.stateCommon.loadingAvailableStores ||
                        props.isLoadingEmployees
                    }
                >
                    {props.periodVisible ? (
                        <Form.Item
                            name="period"
                            label={
                                <p className="ModalParamsShopsComponent__subtitle">
                                    Период
                                </p>
                            }
                        >
                            <DatePicker.RangePicker
                                className="range-picker ModalParamsShopsComponent__rangePicker"
                                format="DD.MM.YYYY"
                                locale={locale}
                                // @ts-ignore
                                getPopupContainer={(trigger) =>
                                    trigger.parentElement
                                }
                                onChange={props.datePickerOnChangeHandler}
                            />
                        </Form.Item>
                    ) : (
                        ""
                    )}
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
                        name="formats"
                        label={
                            <p className="ModalParamsShopsComponent__subtitle">
                                Форматы
                            </p>
                        }
                        rules={[{ required: true, message: "" }]}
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
                                        : "Формат не настроен"}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
                        name="cities"
                        label={
                            <p className="ModalParamsShopsComponent__subtitle">
                                Города
                            </p>
                        }
                        rules={[{ required: true, message: "" }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount="responsive"
                            placeholder="Укажите города"
                            optionFilterProp="children"
                            filterOption={(input: string, option: any) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: any) => {
                                props.setCitiesParamsValue(value)
                            }}
                            allowClear={true}
                        >
                            {props.stateCommon.availableCities.map((param) => (
                                <Option key={param.id} value={param.id}>
                                    {param.id
                                        ? param.value
                                        : "Город неопределен"}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
                        name="stores"
                        label={
                            <p className="ModalParamsShopsComponent__subtitle">
                                Магазины
                            </p>
                        }
                        rules={[{ required: true, message: "" }]}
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
                    <Form.Item
                        className="ModalParamsShopsComponent__item"
                        name="employees"
                        label={
                            <p className="ModalParamsShopsComponent__subtitle">
                                Сотрудники
                            </p>
                        }
                        // rules={[{ required: true, message: '' }]}
                    >
                        <Select
                            mode="multiple"
                            maxTagCount={0}
                            placeholder="Укажите сотрудников"
                            optionFilterProp="children"
                            allowClear={true}
                            //   value={props.listEmployees.map(
                            //       (employee) => employee.employeeGuid
                            //   )}
                            filterOption={(input: string, option: any) =>
                                inputContainOption(input, option)
                            }
                            onChange={(value: string[]) => {
                                if (value.includes("all")) {
                                    let fr = props.listEmployees.map(
                                        (employee) => employee.employeeGuid
                                    )
                                    props.setEmployeesValues(fr)
                                    props.form.setFieldsValue({
                                        employees: fr,
                                    })
                                } else {
                                    props.setEmployeesValues(value)
                                }
                            }}
                        >
                            <Option key="all" value="all">
                                Выбрать всех
                            </Option>
                            {props.listEmployees.map((param) => (
                                <Option
                                    key={param.employeeGuid}
                                    value={param.employeeGuid}
                                >
                                    {param.employee}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Spin>
            </Form>
        </Modal>
    )
}
