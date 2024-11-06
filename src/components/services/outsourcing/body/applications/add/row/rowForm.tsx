import { Select, Form, DatePicker, Flex } from 'antd'
import { DateFormat, OutsourcingApplicationRowAddFormComponentProps } from 'types'
import locale from 'antd/es/date-picker/locale/ru_RU'
import dayjs, { Dayjs } from 'dayjs'
import './styles.css'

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
                style={{ width: '100%' }}
                wrap={'wrap'}
                justify={'center'}
                align={'center'}
            >
                <Form.Item
                    name="period"
                    label="Период"
                    className="addRow__item"
                >
                    <DatePicker.RangePicker
                        className="range-picker"
                        format="DD.MM.YYYY"
                        locale={locale}
                        // @ts-ignore
                        getPopupContainer={(trigger) => trigger.parentElement}
                        onChange={props.datePickerOnChangeHandler}
                        disabledDate={(currentDate: Dayjs) => {
                            return (
                                dayjs().isAfter(currentDate, 'day') ||
                                !currentDate.isBetween(
                                    dayjs(
                                        props.stateOutsourcing.period.startDate,
                                        DateFormat.toStringDDDot
                                    ),
                                    dayjs(
                                        props.stateOutsourcing.period.endDate,
                                        DateFormat.toStringDDDot
                                    ),
                                    'days',
                                    '[]'
                                )
                            )
                        }}
                    />
                </Form.Item>
                <Form.Item
                    name="employees"
                    label="Сотрудники"
                    className="addRow__item"
                    // rules={[{ required: true, message: '' }]}
                >
                    <Select
                        mode="multiple"
                        maxTagCount={'responsive'}
                        placeholder="Укажите сотрудников"
                        optionFilterProp="children"
                        allowClear={true}
                        filterOption={(input, option) =>
                            (option?.label ?? '')
                                .toLowerCase()
                                .includes(input.toLowerCase())
                        }
                        options={props.listEmployees.map((e) => ({
                            value: e.employeeGuid,
                            label: e.employee,
                        }))}
                        onChange={(value: string[], options: any) => {
                            const selectedEmployees = options.map(
                                (option: any) => ({
                                    employeeGuid: option.value,
                                    employee: option.label,
                                })
                            )
                            props.changeTableEmployee(selectedEmployees)
                        }}
                    >
                        {props.listEmployees.map((emp) => (
                            <Option key={emp.employeeGuid} value={emp.employee}>
                                {emp.employee}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
            </Flex>
        </Form>
    )
}
