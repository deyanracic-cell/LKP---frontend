import { FC } from "react"
import { Select, Form, DatePicker, Flex, FormInstance } from "antd"
import locale from "antd/es/date-picker/locale/ru_RU"
import {
    IOutsourcingEmployeesTableRow,
    ISelectedEmployees,
} from "api/outsourcing/types"
import { DatePickerOnChangeHandlerType } from "types"
import "./styles.css"

const { Option } = Select

export interface IOutsourcingApplicationRowAddFormComponentProps {
    form: FormInstance
    listEmployees: IOutsourcingEmployeesTableRow[]
    datePickerOnChangeHandler: DatePickerOnChangeHandlerType
    changeTableEmployee: (employees: ISelectedEmployees[]) => void
}

interface IEmployeesSelectOption {
    children: string
    label: string
    value: string
}

export const OutsourcingApplicationRowAddFormComponent: FC<
    IOutsourcingApplicationRowAddFormComponentProps
> = ({
    form,
    listEmployees,
    datePickerOnChangeHandler,
    changeTableEmployee,
}) => {
    return (
        <Form
            form={form}
            layout="horizontal"
            size="small"
            className="addRow__form"
        >
            <Flex
                gap={10}
                style={{ width: "100%" }}
                wrap="wrap"
                justify="center"
                align="center"
            >
                <Form.Item
                    name="period"
                    label={
                        <p className="OutsourcingApplicationRowAddFormComponent__formKeyText">
                            Период
                        </p>
                    }
                    className="OutsourcingApplicationRowAddFormComponent__formItem"
                >
                    <DatePicker.RangePicker
                        className="range-picker"
                        format="DD.MM.YYYY"
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={datePickerOnChangeHandler}
                    />
                </Form.Item>
                <Form.Item
                    name="employees"
                    label={
                        <p className="OutsourcingApplicationRowAddFormComponent__formKeyText">
                            Сотрудники
                        </p>
                    }
                    className="OutsourcingApplicationRowAddFormComponent__formItem"
                >
                    <Select
                        mode="multiple"
                        maxTagCount="responsive"
                        placeholder="Укажите сотрудников"
                        optionFilterProp="children"
                        getPopupContainer={(triggerNode) =>
                            triggerNode.parentNode
                        }
                        allowClear
                        filterOption={(input, option) =>
                            String(option?.label ?? "")
                                .toLowerCase()
                                .includes(input.toLowerCase())
                        }
                        onChange={(value: string[], options) => {
                            let selectedEmployees: ISelectedEmployees[]

                            if (value.includes("all")) {
                                selectedEmployees = listEmployees.map(
                                    (emp: IOutsourcingEmployeesTableRow) => ({
                                        employeeGuid: emp.employeeGuid,
                                        employee: emp.employee,
                                    })
                                )
                                form.setFieldsValue({
                                    employees: selectedEmployees.map(
                                        (e) => e.employeeGuid
                                    ),
                                })
                            } else {
                                selectedEmployees = (options || [])?.map(
                                    (option: IEmployeesSelectOption) => ({
                                        employeeGuid: option.value,
                                        employee: option.label,
                                    })
                                )
                            }

                            changeTableEmployee(selectedEmployees)
                        }}
                    >
                        <Option label="all" value="all">
                            Выбрать всех
                        </Option>
                        {listEmployees.map((e) => (
                            <Option value={e.employeeGuid} label={e.employee}>
                                {e.employee}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
            </Flex>
        </Form>
    )
}
