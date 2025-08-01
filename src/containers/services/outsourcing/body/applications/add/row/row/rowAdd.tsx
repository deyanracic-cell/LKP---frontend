/* eslint-disable */

import { FC, useCallback, useEffect, useMemo, useState } from "react"
import { DateFormat, DatePickerType, IApplicationEmployeesByDate } from "types"
import dayjs from "dayjs"
import { getWeekDay } from "modules/weeksday"
import { FormInstance } from "antd"
import {
    IOutsourcingApplicationAddRowEmployeesRequest,
    IOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsTableAddTableRow,
    IOutsourcingApplicationsTableRow,
    IOutsourcingEmployeesTableRow,
    ISelectedEmployees,
} from "api/outsourcing/types"
import { OutsourcingApplicationRowAddComponent } from "components/services/outsourcing/body/applications/add/row/row"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { openNotification } from "modules/common"
import { checkTimeCrossing } from "modules/utils"
import { BaseButton } from "components/ui/BaseButton/BaseButton"
import { OutsourcingApplicationRowEmploymentCell } from "./rowEmploymentCell"
import { checkShowDeleteButton } from "../../../utils"
import "./styles.css"

interface IOutsourcingApplicationRowAddProps {
    form: FormInstance
    addEmployeeRequest: (
        empList: IOutsourcingApplicationAddRowEmployeesRequest[]
    ) => void
    deleteEmployeeInEntireRow: (
        empList: IOutsourcingApplicationAddRowEmployeesRequest[]
    ) => void
    deleteEmployeeRequest: (
        emp: IOutsourcingApplicationAddRowEmployeesRequest
    ) => void
    startDate: string
    endDate: string
    visible: boolean
    isLoading: boolean
    close: () => void
    applyParameters: () => void
    listEmployees: IOutsourcingEmployeesTableRow[]
    addRowRecord: IOutsourcingApplicationsTableRow
    isDisabledBtnSendEmployees: boolean
}

const SUMMARY_ROW_TITLE = "Запрошено/назначено"

export const OutsourcingApplicationRowAdd: FC<
    IOutsourcingApplicationRowAddProps
> = (props) => {
    const applicationEmployeesByDate = useSelector(
        (state: IRootState) => state.outsourcing.applicationEmployeesByDate
    )
    const [startDate, setStartDate] = useState(props.startDate)
    const [endDate, setEndDate] = useState(props.endDate)
    const [selectedEmployees, setSelectedEmployees] = useState<
        ISelectedEmployees[]
    >([])
    const [newTableRows, setNewTableRows] = useState<
        IOutsourcingApplicationsTableAddTableRow[]
    >([])
    const [
        applicationEmployeesByDateLocal,
        setApplicationEmployeesByDateLocal,
    ] = useState<IApplicationEmployeesByDate>()

    useEffect(() => {
        setStartDate(props.startDate)
        setEndDate(props.endDate)
    }, [props.endDate, props.startDate])
    useEffect(() => {
        setApplicationEmployeesByDateLocal({
            ...applicationEmployeesByDate,
        })
    }, [applicationEmployeesByDate])

    const selectedDataEmployeesTable = useMemo(() => {
        return selectedEmployees.map((emp) => {
            return {
                ...props.addRowRecord,
                employee: emp.employee,
                employeeGuid: emp.employeeGuid,
            }
        })
    }, [selectedEmployees, props.addRowRecord])

    useEffect(() => {
        setNewTableRows(selectedDataEmployeesTable)
    }, [selectedDataEmployeesTable])

    const checkEmployeeOtherTasks = (
        date: string,
        timeStart: string,
        timeEnd: string,
        employeeGuid: string,
        guidString: string
    ) => {
        const result: {
            isAvailable: boolean
            employee: string
            otherTasks: {
                shop: string
                typeWork: string
                direction: string
            }[]
        } = { isAvailable: false, employee: "", otherTasks: [] }
        if (!applicationEmployeesByDateLocal) {
            return result
        }

        const dateMatches: IOutsourcingApplicationsByDate[] = []

        Object.keys(applicationEmployeesByDateLocal).forEach((key) => {
            if (applicationEmployeesByDateLocal[key]) {
                const tempDateMatches = applicationEmployeesByDateLocal[
                    key
                ].filter((emp) => {
                    return emp.date === date
                })
                dateMatches.push(...tempDateMatches)
            }
        })
        if (dateMatches.length > 0) {
            dateMatches.forEach((task) => {
                if (
                    task.guidEmployee === employeeGuid &&
                    task.guidTask !== guidString
                ) {
                    const timeOverlap = checkTimeCrossing(
                        task.timeStart,
                        task.timeEnd,
                        timeStart,
                        timeEnd
                    )
                    if (timeOverlap) {
                        result.isAvailable = true
                        result.employee = task.employee

                        result.otherTasks.push({
                            shop: task.shop,
                            typeWork: task.typeWork,
                            direction: task.direction,
                        })
                    }
                }
            })
        } else {
            return result
        }
        return result
    }

    const updatedTableRows = useCallback(
        (
            record: IOutsourcingApplicationsTableAddTableRow,
            data: Pick<IOutsourcingApplications, "guidTask" | "date">,
            isAssigned: boolean
        ): boolean => {
            let currIsAssigned = isAssigned
            let isUpdated = false // флаг, что произошли изменения

            const totalFactAndPlan =
                newTableRows[0].outsourcingApplication.reduce(
                    (acc, curr) => {
                        if (
                            curr.date === data.date &&
                            curr.guidTask === data.guidTask
                        ) {
                            acc.totalFact += curr.countFact
                            acc.totalPlan += curr.countPlan
                        }
                        return acc
                    },
                    { totalFact: 0, totalPlan: 0 }
                )

            const addEmployeeRequestList: IOutsourcingApplicationAddRowEmployeesRequest[] =
                []

            const updatedOutsourcingApplication =
                newTableRows[0].outsourcingApplication.map((app) => {
                    // Проверяем совпадение даты и задачи
                    const isSameTask =
                        app.date === data.date && app.guidTask === data.guidTask

                    if (!isSameTask || isUpdated) {
                        return app
                    }

                    const isCurrentEmployee =
                        app.guidEmployee === record.employeeGuid &&
                        app.employee === record.employee

                    // Удаление сотрудника
                    if (currIsAssigned && isCurrentEmployee) {
                        props.deleteEmployeeRequest({
                            employee: record.employeeGuid,
                            dateFrom: app.date,
                            dateTo: app.date,
                            guidStringTask: app.guidStringTask,
                            deleted: true,
                        })

                        currIsAssigned = false
                        isUpdated = true

                        return {
                            ...app,
                            countFact: app.countFact - 1,
                            employee: "",
                            guidEmployee: "",
                            employeeGuid: "",
                        }
                    }

                    // Добавление сотрудника
                    if (!currIsAssigned) {
                        if (app.countPlan > app.countFact) {
                            isUpdated = true
                            currIsAssigned = true

                            addEmployeeRequestList.push({
                                employee: record.employeeGuid,
                                dateFrom: app.date,
                                dateTo: app.date,
                                guidStringTask: app.guidStringTask,
                                deleted: false,
                            })

                            return {
                                ...app,
                                countFact: app.countFact + 1,
                                employee: record.employee,
                                guidEmployee: record.employeeGuid,
                                employeeGuid: record.employeeGuid,
                            }
                        }

                        if (
                            totalFactAndPlan.totalPlan <=
                            totalFactAndPlan.totalFact
                        ) {
                            currIsAssigned = false
                            isUpdated = true

                            openNotification(
                                "info",
                                "Ошибка",
                                "Нельзя добавить сотрудника к заявке, т.к. максимальное количество сотрудников достигнуто"
                            )
                        }
                    }

                    return app
                })

            if (addEmployeeRequestList.length > 0) {
                props.addEmployeeRequest(addEmployeeRequestList)
            }

            const updatedNewTableRows = newTableRows.map((row) => ({
                ...row,
                outsourcingApplication: updatedOutsourcingApplication,
            }))
            setNewTableRows(updatedNewTableRows)
            return currIsAssigned
        },
        [selectedDataEmployeesTable, newTableRows, setNewTableRows]
    )

    const updatedAllTableRows = useCallback(
        (
            record: IOutsourcingApplicationsTableAddTableRow,
            isDelete: boolean
        ) => {
            const newRows = structuredClone(newTableRows) // глубокая копия
            const newUpdArray: IOutsourcingApplicationAddRowEmployeesRequest[] =
                []

            let currentDay = dayjs().startOf("day").clone()
            const day2 = dayjs(endDate, DateFormat.toStringDDDot)
                .startOf("day")
                .clone()

            // проходим по каждой дате в указанном диапазоне начиная с текущей даты
            while (day2.isSameOrAfter(currentDay)) {
                const dayKey = currentDay.format("YYYY-MM-DD")
                const data = record[dayKey]

                if (data) {
                    // проверка доступности сотрудника для текущей задачи
                    const isEmployeeAvailableData = checkEmployeeOtherTasks(
                        data.date,
                        data.timeStart,
                        data.timeEnd,
                        record.employeeGuid,
                        data.guidTask
                    )

                    newRows.forEach(
                        (row: IOutsourcingApplicationsTableAddTableRow) => {
                            row.outsourcingApplication.forEach(
                                (task: IOutsourcingApplications) => {
                                    // совпадает ли дата задачи с текущей датой
                                    if (task.date === dayKey) {
                                        // проверяем был ли сотрудник на такую задачу в такую дату ранее назначен - для избежания дубля назначения
                                        const isAssigned = newRows.some(
                                            (
                                                rowValue: IOutsourcingApplicationsTableAddTableRow
                                            ) =>
                                                rowValue.outsourcingApplication.some(
                                                    (app) =>
                                                        app.date === dayKey &&
                                                        app.guidEmployee ===
                                                            record.employeeGuid &&
                                                        task.guidTask ===
                                                            data.guidTask
                                                )
                                        )

                                        // Удаление сотрудника
                                        if (
                                            task.countFact !== 0 &&
                                            task.countPlan >= task.countFact &&
                                            isAssigned &&
                                            !isEmployeeAvailableData.isAvailable &&
                                            task.guidTask === data.guidTask &&
                                            isDelete &&
                                            task.guidEmployee ===
                                                record.employeeGuid &&
                                            task.employee === record.employee
                                        ) {
                                            newUpdArray.push({
                                                employee: record.employeeGuid,
                                                dateFrom: task.date,
                                                dateTo: task.date,
                                                guidStringTask:
                                                    task.guidStringTask,
                                                deleted: true,
                                            })

                                            task.countFact -= 1
                                            task.employee = ""
                                            task.guidEmployee = ""
                                            task.employeeGuid = ""
                                        }

                                        if (
                                            task.countPlan > task.countFact &&
                                            !isAssigned &&
                                            !isEmployeeAvailableData.isAvailable &&
                                            task.guidTask === data.guidTask &&
                                            !isDelete
                                        ) {
                                            newUpdArray.push({
                                                employee: record.employeeGuid,
                                                dateFrom: task.date,
                                                dateTo: task.date,
                                                guidStringTask:
                                                    task.guidStringTask,
                                                deleted: false,
                                            })
                                            // назначаем сотрудника на задачу
                                            task.countFact += 1
                                            task.employee = record.employee
                                            task.guidEmployee =
                                                record.employeeGuid
                                        }
                                    }
                                }
                            )
                        }
                    )
                }

                currentDay = currentDay.add(1, "day")
            }

            if (newUpdArray.length > 0) {
                isDelete
                    ? props.deleteEmployeeInEntireRow(newUpdArray)
                    : props.addEmployeeRequest(newUpdArray)
            }

            setNewTableRows(newRows)
        },
        [newTableRows, endDate, selectedDataEmployeesTable]
    )
    const updatedAllApplicationEmployeesByDate = useCallback(
        (record: IOutsourcingApplicationsTableAddTableRow) => {
            if (!applicationEmployeesByDateLocal) return

            // создаем глубокую копию состояния applicationEmployeesByDate
            const updatedState = structuredClone(
                applicationEmployeesByDateLocal
            )

            let day1 = dayjs().clone()
            const day2 = dayjs(endDate, DateFormat.toStringDDDot).clone()

            // проходим по всем датам в указанном диапазоне
            while (day1 <= day2) {
                const dayKey = day1.format("YYYY-MM-DD")
                const data = record[dayKey]

                // если есть данные по текущей дате, то проверяем их
                if (data) {
                    const currDateTasks = updatedState[dayKey]

                    // проверка доступности сотрудника для текущей задачи
                    const isEmployeeAvailableData = checkEmployeeOtherTasks(
                        data.date,
                        data.timeStart,
                        data.timeEnd,
                        record.employeeGuid,
                        data.guidTask
                    )

                    // если есть задачи на текущую дату, то проходим по ним
                    if (currDateTasks) {
                        for (let task of currDateTasks) {
                            // проверяем, назначался ли такой сотрудник на **эту задачу**
                            const isAssignedToTask =
                                task.guidEmployee === record.employeeGuid

                            // используем результат функции checkEmployeeOtherTasks
                            const hasTimeOverlap =
                                isEmployeeAvailableData.isAvailable

                            // назначаем сотрудника, если он не был ранее назначен на задачу и нет пересечения времени
                            if (
                                task.countPlan > task.countFact &&
                                !isAssignedToTask &&
                                !hasTimeOverlap &&
                                data.guidTask === task.guidTask &&
                                task.gender === data.gender &&
                                task.timeStart === data.timeStart &&
                                task.timeEnd === data.timeEnd
                            ) {
                                task.countFact += 1
                                task.employee = record.employee
                                task.guidEmployee = record.employeeGuid

                                // прерываем цикл, чтобы назначить сотрудника только на одну задачу за эту дату
                                break
                            }
                        }
                    }
                }

                day1 = day1.add(1, "day")
            }

            setApplicationEmployeesByDateLocal(updatedState)
        },
        [
            applicationEmployeesByDateLocal,
            endDate,
            newTableRows,
            selectedDataEmployeesTable,
        ]
    )
    const updatedApplicationEmployeesByDate = useCallback(
        (
            record: IOutsourcingApplicationsTableAddTableRow,
            data: IOutsourcingApplications,
            isAssigned: boolean
        ): void => {
            if (!applicationEmployeesByDateLocal)
                return applicationEmployeesByDateLocal
            let isUpdated = false // Флаг, что произошли изменения

            const updatedState = structuredClone(
                applicationEmployeesByDateLocal
            )

            const currDate = updatedState[data.date]
            if (currDate) {
                for (let emp in currDate) {
                    if (
                        currDate[emp].guidTask === data.guidTask &&
                        !isUpdated &&
                        currDate[emp].gender === data.gender &&
                        currDate[emp].timeStart === data.timeStart &&
                        currDate[emp].timeEnd === data.timeEnd
                    ) {
                        if (isAssigned) {
                            if (
                                currDate[emp].countPlan >
                                currDate[emp].countFact
                            ) {
                                currDate[emp].employee = record.employee
                                currDate[emp].guidEmployee = record.employeeGuid
                                currDate[emp].countFact++
                                isUpdated = true
                            }
                        } else {
                            if (
                                currDate[emp].employee === record.employee ||
                                currDate[emp].guidEmployee ===
                                    record.employeeGuid
                            ) {
                                currDate[emp].employee = ""
                                currDate[emp].guidEmployee = ""
                                currDate[emp].countFact--
                                isUpdated = true
                            }
                        }
                    }
                }
            }
            setApplicationEmployeesByDateLocal(updatedState)
        },
        [
            selectedDataEmployeesTable,
            newTableRows,
            applicationEmployeesByDateLocal,
            setApplicationEmployeesByDateLocal,
        ]
    )

    const handleClickEmploymentCell = useCallback(
        (
            record: IOutsourcingApplicationsTableAddTableRow,
            data: IOutsourcingApplications,
            isAssigned: boolean
        ): boolean => {
            let currIsAssigned = isAssigned

            const currentDay = dayjs()
            const clickDay = dayjs(data.date, "YYYY-MM-DD")
            if (clickDay.isBefore(currentDay, "day")) {
                openNotification(
                    "info",
                    "Запрет",
                    `Запрещено назначение на прошедшие даты заявок`
                )
            } else {
                // проверяем, есть ли у сотрудника заявки на текущую дату
                const isEmployeeAvailableData = checkEmployeeOtherTasks(
                    data.date,
                    data.timeStart,
                    data.timeEnd,
                    record.employeeGuid,
                    data.guidTask
                )

                // выводим сообщение если у сотрудника пересечение времени по другим заявкам
                if (isEmployeeAvailableData.isAvailable) {
                    const description = isEmployeeAvailableData.otherTasks
                        .map((e, index) => {
                            return `${index + 1}. Магазин: ${
                                e.shop
                            } / Направление: ${e.direction} / Вид работы: ${
                                e.typeWork
                            }`
                        })
                        .join(", ")
                    openNotification(
                        "info",
                        "Пересечение времени",
                        `Сотрудник ${isEmployeeAvailableData.employee} назначен по: ${description}`
                    )
                } else {
                    // если пересечения нет, то добавляем в предварительную заявку
                    updatedTableRows(record, data, isAssigned)
                    updatedApplicationEmployeesByDate(record, data, !isAssigned)
                }
            }

            return currIsAssigned
        },
        [selectedDataEmployeesTable, newTableRows]
    )
    const changeTableEmployee = (employees: ISelectedEmployees[]) => {
        setSelectedEmployees(employees)
    }

    const getTotalAssignedEmloyeesRowInfo = useCallback(
        (
            row: IOutsourcingApplications,
            record: IOutsourcingApplicationsTableAddTableRow
        ) => {
            let filteredApplications: IOutsourcingApplicationsByDate[] = []
            if (
                applicationEmployeesByDateLocal &&
                applicationEmployeesByDateLocal[row.date]
            ) {
                filteredApplications = applicationEmployeesByDateLocal[
                    row.date
                ].filter((r) => {
                    if (
                        r.directionId == record.directionId &&
                        r.typeWorkId === record.typeWorkId &&
                        r.date === row.date &&
                        r.guidTask === row.guidTask &&
                        r.timeStart === row.timeStart &&
                        r.timeEnd === row.timeEnd &&
                        r.gender === row.gender &&
                        r.shopId === record.shopId
                    ) {
                        return r
                    }
                })
            }
            const assignedEmployees = filteredApplications
                .filter((e) => e.employee !== "")
                .map((e) => e.employee)
                .sort()

            return assignedEmployees
        },
        [applicationEmployeesByDateLocal]
    )

    const getTotalCountRowInfo = useCallback(
        (
            newTableRows: IOutsourcingApplicationsTableAddTableRow[],
            dayKey: string
        ) => {
            if (newTableRows.length === 0) return null
            const total = newTableRows[0].outsourcingApplication
                .filter((e) => e.date === dayKey)
                .reduce(
                    (acc, curr) => {
                        acc.fact += curr.countFact
                        acc.plan += curr.countPlan
                        return acc
                    },
                    {
                        fact: 0,
                        plan: 0,
                    }
                )
            return total
        },
        [newTableRows]
    )

    const getColumnsAdd = useCallback(() => {
        const columns: any = []

        let day1 = dayjs(startDate, DateFormat.toStringDDDot).clone()
        const day2 = dayjs(endDate, DateFormat.toStringDDDot).clone()

        while (day1 <= day2) {
            const dayKey = day1.format("YYYY-MM-DD")
            columns.push({
                title: day1.format("DD.MM"),
                className: "head-dt OutsourcingApplicationRowAdd__cell",
                align: "center",
                width: 55,
                children: [
                    {
                        title: getWeekDay(day1.isoWeekday())?.toUpperCase(),
                        align: "center",
                        className:
                            "outsourcing-datetd OutsourcingApplicationRowAdd__cell",
                        children: [
                            {
                                dataIndex: dayKey,
                                align: "center",
                                className:
                                    "outsourcing-datetd outsourcing-datetd_top OutsourcingApplicationRowAdd__cell",
                                render: (
                                    row: IOutsourcingApplications,
                                    record: IOutsourcingApplicationsTableAddTableRow
                                ) => {
                                    if (
                                        record &&
                                        record.key === "summary-row"
                                    ) {
                                        const total = getTotalCountRowInfo(
                                            newTableRows,
                                            dayKey
                                        )
                                        if (total && total.plan > 0) {
                                            return (
                                                <p className="OutsourcingApplicationRowAdd__headerTableTitle">
                                                    {total?.plan}/{total?.fact}
                                                </p>
                                            )
                                        } else {
                                            return <p></p>
                                        }
                                    }
                                    if (row && record) {
                                        const total =
                                            getTotalAssignedEmloyeesRowInfo(
                                                row,
                                                record
                                            )
                                        return (
                                            <OutsourcingApplicationRowEmploymentCell
                                                record={record}
                                                row={row}
                                                onClick={(isAssigned) =>
                                                    handleClickEmploymentCell(
                                                        record,
                                                        row,
                                                        isAssigned
                                                    )
                                                }
                                                totalAssignedEmployeesInfo={
                                                    total
                                                }
                                            />
                                        )
                                    }
                                },
                            },
                        ],
                    },
                ],
            })

            day1 = day1.add(1, "day")
        }
        return columns
    }, [
        startDate,
        endDate,
        newTableRows,
        selectedDataEmployeesTable,
        applicationEmployeesByDateLocal,
    ])

    const columns = useMemo(() => {
        return [
            {
                title: "Сотрудники",
                dataIndex: "employee",
                align: "left",
                ellipsis: true,
                className: "min-width outsorsing-table__shop",
                fixed: "left",
                width: 150,
                render: (text: string, record: any) => {
                    return (
                        <p
                            className={`OutsourcingApplicationRowAdd__cellValueText ${record.key === "summary-row" ? "OutsourcingApplicationRowAdd__cellValueText_bold" : ""}`}
                        >
                            {text}
                        </p>
                    )
                },
            },
            {
                title: "На всю строку",
                dataIndex: "actions",
                align: "center",
                fixed: "left",
                width: 120,
                render: (
                    _: any,
                    record: IOutsourcingApplicationsTableAddTableRow
                ) => {
                    if (record && record.employee !== SUMMARY_ROW_TITLE) {
                        const isShowDeleteButton = checkShowDeleteButton(record)
                        return (
                            <>
                                <BaseButton
                                    className="height-32"
                                    text="Назначить"
                                    type="button"
                                    onClick={() => {
                                        updatedAllTableRows(record, false)
                                        updatedAllApplicationEmployeesByDate(
                                            record
                                        )
                                    }}
                                />
                                {isShowDeleteButton && (
                                    <BaseButton
                                        className="height-32 OutsourcingApplicationRowAdd__deleteBtn"
                                        text="Удалить"
                                        type="button"
                                        onClick={() => {
                                            updatedAllTableRows(record, true)
                                            updatedAllApplicationEmployeesByDate(
                                                record
                                            )
                                        }}
                                    />
                                )}
                            </>
                        )
                    }
                    return null
                },
            },
            ...getColumnsAdd(),
        ]
    }, [getColumnsAdd])

    const datePickerOnChangeHandler = (
        date: DatePickerType,
        dateString: string[]
    ) => {
        if (date === null) {
            setStartDate(props.startDate)
            setEndDate(props.endDate)
        } else {
            setStartDate(dateString[0])
            setEndDate(dateString[1])
        }
    }

    const resetTableData = () => {
        setApplicationEmployeesByDateLocal({
            ...applicationEmployeesByDate,
        })
        setNewTableRows([])
        setSelectedEmployees([])
    }

    // формируем финальный массив строк для таблицы
    const tableRowsWithSummary = useMemo(() => {
        const summaryRow = {
            key: "summary-row",
            employee: SUMMARY_ROW_TITLE,
            outsourcingApplication: [],
        }
        return [...newTableRows, summaryRow]
    }, [
        startDate,
        endDate,
        newTableRows,
        selectedDataEmployeesTable,
        applicationEmployeesByDateLocal,
    ])

    return (
        <OutsourcingApplicationRowAddComponent
            visible={props.visible}
            close={props.close}
            isLoading={props.isLoading}
            isDisabledBtnSendEmployees={props.isDisabledBtnSendEmployees}
            applyParameters={props.applyParameters}
            form={props.form}
            changeTableEmployee={changeTableEmployee}
            listEmployees={props.listEmployees}
            addRowRecord={props.addRowRecord}
            tableRows={tableRowsWithSummary}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            columns={columns}
            resetTableData={resetTableData}
        />
    )
}
