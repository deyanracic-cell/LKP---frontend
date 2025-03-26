/* eslint-disable */

import { Select, Form, DatePicker, Flex } from "antd"
import { OutsourcingApplicationRowAddFormComponentProps } from "types"
import locale from "antd/es/date-picker/locale/ru_RU"
import "./styles.css"
import { IOutsourcingEmployeesTableRow } from "api/outsourcing/types"

const { Option } = Select

export const OutsourcingApplicationRowAddFormComponent: React.FC<
    OutsourcingApplicationRowAddFormComponentProps
> = (props) => {
    return (
        <Form
            form={props.form}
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
                        onChange={props.datePickerOnChangeHandler}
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
                    // rules={[{ required: true, message: '' }]}
                >
                    <Select
                        mode="multiple"
                        maxTagCount={"responsive"}
                        placeholder="Укажите сотрудников"
                        optionFilterProp="children"
                        getPopupContainer={(triggerNode) =>
                            triggerNode.parentNode
                        }
                        allowClear={true}
                        filterOption={(input, option) =>
                            (option?.label ?? "")
                                .toLowerCase()
                                .includes(input.toLowerCase())
                        }
                        onChange={(value: string[], options: any) => {
                            let selectedEmployees: {
                                employee: string
                                employeeGuid: string
                            }[]
                            if (value.includes("all")) {
                                selectedEmployees = props.listEmployees.map(
                                    (emp: IOutsourcingEmployeesTableRow) => ({
                                        employeeGuid: emp.employeeGuid,
                                        employee: emp.employee,
                                    })
                                )
                                props.form.setFieldsValue({
                                    employees: selectedEmployees.map(
                                        (e) => e.employeeGuid
                                    ),
                                })
                            } else {
                                selectedEmployees = options.map(
                                    (option: any) => ({
                                        employeeGuid: option.value,
                                        employee: option.label,
                                    })
                                )
                            }

                            props.changeTableEmployee(selectedEmployees)
                        }}
                    >
                        <Option label="all" value="all">
                            Выбрать всех
                        </Option>
                        {props.listEmployees.map((e) => (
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
