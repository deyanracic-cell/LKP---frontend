/* eslint-disable */

import { FC } from "react"
import dayjs from "dayjs"
import {
    Modal,
    Select,
    Form,
    DatePicker,
    Space,
    Input,
    TimePicker,
    Table,
    FormInstance,
} from "antd"
import { Tooltip } from "antd/lib"
import {
    IOutsourcingAddDayEmployeeTableRow,
    IOutsourcingAddDayInfo,
    IOutsourcingEmployeesTableRow,
} from "api/outsourcing/types"
import { TitleModal } from "components/ui/titleModal/titleModal"
import { ReactComponent as ModalCloseIcon } from "icons/cancel.svg"
import { ButtonDashed } from "components/ui/buttonDashed/buttonDashed"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import "./styles.css"

interface IOutsourcingApplicationDayAddComponentProps {
    visible: boolean
    loading: boolean
    applyParameters: () => void
    close: () => void
    form: FormInstance
    listEmployees: IOutsourcingEmployeesTableRow[]
    addDayRecord: IOutsourcingAddDayInfo
    tableEmployees: IOutsourcingAddDayEmployeeTableRow[]
    changeTableEmployee: (
        index: number,
        employeeGuid: string | undefined,
        startTime: string,
        endTime: string,
        guidStringTask: string,
        employeeName: string | undefined
    ) => void
}

const formEditingAvailable = (addDayRecord: IOutsourcingAddDayInfo) => {
    if (!addDayRecord) return true

    return new Date(addDayRecord.date) > new Date(Date.now() - 86400000)
}

export const OutsourcingApplicationDayAddComponent: FC<
    IOutsourcingApplicationDayAddComponentProps
> = (props) => {
    function getColumns() {
        const commonColumns = [
            {
                title: (
                    <p className="OutsourcingApplicationDayAddComponent__tableHeaderTitle">
                        Период
                    </p>
                ),
                dataIndex: "startTime",
                align: "center",
                width: 80,
                render: (
                    startTime: string,
                    record: IOutsourcingAddDayEmployeeTableRow,
                    index: number
                ) => {
                    return (
                        <TimePicker.RangePicker
                            className="OutsourcingApplicationDayAddComponent__period"
                            style={{ width: 140 }}
                            disabled
                            onChange={(
                                values: any,
                                formatString: [string, string]
                            ) =>
                                props.changeTableEmployee(
                                    index,
                                    record.employeeGuid,
                                    formatString[0],
                                    formatString[1],
                                    record.guidStringTask,
                                    ""
                                )
                            }
                            format="HH:mm"
                            allowClear={false}
                            minuteStep={15}
                            disabledTime={(_, type?: "start" | "end") => {
                                const hStart = dayjs(
                                    props.addDayRecord.timeStart,
                                    "HH:mm:ss"
                                ).hour()
                                const hEnd = dayjs(
                                    props.addDayRecord.timeEnd,
                                    "HH:mm:ss"
                                ).hour()
                                // if (type === "start") {
                                //   return { disabledHours: () => [...Array(hStart).keys()] };
                                // } else {
                                return {
                                    disabledHours: () => [
                                        ...Array(hStart).keys(),
                                        ...Array.from(
                                            { length: 24 - hEnd + 1 },
                                            (n, i) => i + hEnd
                                        ),
                                    ],
                                }
                                // }
                            }}
                            value={[
                                dayjs(record.timeStart, "HH:mm"),
                                dayjs(record.timeEnd, "HH:mm"),
                            ]}
                        />
                    )
                },
            },
            {
                title: (
                    <p className="OutsourcingApplicationDayAddComponent__tableHeaderTitle">
                        Пол
                    </p>
                ),
                dataIndex: "gender",
                align: "center",
                width: 45,
                render: (index: number) => {
                    return (
                        <p className="OutsourcingApplicationDayAddComponent__tableValue">
                            {props.addDayRecord.gender}
                        </p>
                    )
                },
            },
            {
                title: (
                    <p className="OutsourcingApplicationDayAddComponent__tableHeaderTitle">
                        Комментарий заказчика
                    </p>
                ),
                dataIndex: "comment",
                align: "left",
                width: 200,
                render: (text: string, record: any) => {
                    return (
                        <Tooltip title={record.comment}>
                            {record.comment}
                        </Tooltip>
                    )
                },
            },
            {
                title: (
                    <p className="OutsourcingApplicationDayAddComponent__tableHeaderTitle">
                        Сотрудник
                    </p>
                ),
                dataIndex: "employeeGuid",
                align: "left",
                width: 140,
                render: (
                    employeeGuid: string,
                    record: IOutsourcingAddDayEmployeeTableRow,
                    index: number
                ) => {
                    return (
                        <Form.Item noStyle name={["employee", record.key]}>
                            <Select
                                showSearch
                                placeholder="Выберите сотрудника"
                                optionFilterProp="children"
                                allowClear
                                onChange={(employeeGuid: string) => {
                                    const employee = props.listEmployees.find(
                                        (employee) =>
                                            employee.employeeGuid ===
                                            employeeGuid
                                    )
                                    const emp = employeeGuid
                                        ? employeeGuid
                                        : undefined
                                    props.changeTableEmployee(
                                        index,
                                        emp,
                                        record.timeStart,
                                        record.timeEnd,
                                        record.guidStringTask,
                                        employee?.employee
                                    )
                                }}
                                filterOption={(input, option) =>
                                    (option?.label ?? "")
                                        .toLowerCase()
                                        .includes(input.toLowerCase())
                                }
                                options={props.listEmployees.map((e) => ({
                                    value: e.employeeGuid,
                                    label: e.employee,
                                }))}
                            />
                        </Form.Item>
                    )
                },
            },
        ]

        return commonColumns
    }

    const columns = getColumns()

    return (
        <Modal
            className="modal OutsourcingApplicationDayAddComponent"
            centered
            keyboard={false}
            maskClosable={false}
            getContainer={false}
            forceRender
            title={<TitleModal text="Планирование дня" />}
            open={props.visible}
            closeIcon={<ModalCloseIcon />}
            onCancel={props.close}
            footer={null}
        >
            <Form
                labelCol={{ span: 5 }}
                form={props.form}
                layout="horizontal"
                size="small"
                disabled={!formEditingAvailable(props.addDayRecord)}
                onFinish={props.applyParameters}
            >
                <Form.Item
                    label={
                        <p className="OutsourcingApplicationDayAddComponent__keyTitle">
                            Период
                        </p>
                    }
                >
                    <Space.Compact>
                        <Form.Item
                            className="OutsourcingApplicationDayAddComponent__formItem"
                            name={["period", "date"]}
                            noStyle
                        >
                            <DatePicker
                                disabled
                                format="DD.MM.YYYY"
                                className="OutsourcingApplicationDayAddComponent__timePicker"
                            />
                        </Form.Item>
                        <Form.Item
                            className="OutsourcingApplicationDayAddComponent__formItem"
                            name={["period", "time"]}
                            noStyle
                        >
                            <TimePicker.RangePicker
                                className="OutsourcingApplicationDayAddComponent__timePicker"
                                style={{ width: 150 }}
                                format="HH:mm"
                                disabled
                            />
                        </Form.Item>
                    </Space.Compact>
                </Form.Item>
                <Form.Item
                    className="OutsourcingApplicationDayAddComponent__formItem"
                    name="store"
                    label={
                        <p className="OutsourcingApplicationDayAddComponent__keyTitle">
                            Магазин
                        </p>
                    }
                >
                    <Input readOnly disabled />
                </Form.Item>
                <Form.Item
                    className="OutsourcingApplicationDayAddComponent__formItem"
                    name="direction"
                    label={
                        <p className="OutsourcingApplicationDayAddComponent__keyTitle">
                            Направление
                        </p>
                    }
                >
                    <Input readOnly disabled />
                </Form.Item>
                <Form.Item
                    className="OutsourcingApplicationDayAddComponent__formItem"
                    name="typeWork"
                    label={
                        <p className="OutsourcingApplicationDayAddComponent__keyTitle">
                            Вид работ
                        </p>
                    }
                >
                    <Input readOnly disabled />
                </Form.Item>
                <Form.Item
                    className="OutsourcingApplicationDayAddComponent__formItem"
                    label={
                        <p className="OutsourcingApplicationDayAddComponent__keyTitle">
                            Сотрудники
                        </p>
                    }
                >
                    <Table
                        className="OutsourcingApplicationDayAddComponent__table"
                        rowClassName="OutsourcingApplicationDayAddComponent__tableRow"
                        id="add-day-employees-table OutsourcingApplicationDayAddComponent__table"
                        bordered={false}
                        loading={props.loading}
                        // @ts-ignore
                        columns={columns}
                        dataSource={props.tableEmployees}
                        pagination={false}
                        size="small"
                        sticky
                        scroll={{ y: 300, x: "max-content" }}
                    />
                </Form.Item>
                <Form.Item
                    className="OutsourcingApplicationDayAddComponent__formItem"
                    label={
                        <p className="OutsourcingApplicationDayAddComponent__keyTitle">
                            Заказ./Запл.(ч)
                        </p>
                    }
                >
                    <Space.Compact>
                        <Form.Item
                            className="OutsourcingApplicationDayAddComponent__formItem"
                            name="hoursPlan"
                            noStyle
                        >
                            <Input style={{ width: 120 }} readOnly disabled />
                        </Form.Item>
                        <Form.Item
                            className="OutsourcingApplicationDayAddComponent__formItem"
                            name="hoursFact"
                            noStyle
                        >
                            <Input style={{ width: 120 }} readOnly disabled />
                        </Form.Item>
                    </Space.Compact>
                </Form.Item>
                {/* СКАЗАЛИ ВРЕМЕННО СКРЫТЬ */}
                {/* <Form.Item
                    className="OutsourcingApplicationDayAddComponent__formItem"
                    name="note"
                    label={
                        <p className="OutsourcingApplicationDayAddComponent__keyTitle">
                            Примечание заказчика
                        </p>
                    }
                >
                    <Input readOnly disabled />
                </Form.Item> */}

                <div className="OutsourcingApplicationDayAddComponent__btns">
                    <ButtonDashed
                        width={200}
                        text="Отмена"
                        key="close"
                        disabled={props.loading}
                        onClick={props.close}
                    />
                    <BaseButton
                        width={200}
                        text="Сохранить"
                        key="save"
                        type="submit"
                    />
                </div>
            </Form>
        </Modal>
    )
}
