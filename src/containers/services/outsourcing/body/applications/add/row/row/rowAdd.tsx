import {
    DateFormat,
    OutsourcingApplicationRowAddProps,
} from 'types'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getWeekDay } from 'modules/weeksday'
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsTableAddTableRow,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types'
import { OutsourcingApplicationRowAddComponent } from 'components/services/outsourcing/body/applications/add/row/row'
import { OutsourcingApplicationRowEmploymentCell } from './rowEmploymentCell'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { openNotification } from 'modules/common'
import { checkTimeCrossing } from 'modules/utils'

export const OutsourcingApplicationRowAdd: React.FC<
    OutsourcingApplicationRowAddProps
> = (props) => {
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const [startDate, setStartDate] = useState(props.startDate)
    const [endDate, setEndDate] = useState(props.endDate)
    const [selectedEmployees, setSelectedEmployees] = useState<
        { employee: string; employeeGuid: string }[]
    >([])
    const [newTableRows, setNewTableRows] = useState<
        IOutsourcingApplicationsTableAddTableRow[]
    >([])
    const [applicationEmployeesByDate, setApplicationEmployeesByDate] =
        useState<{
            [key: string]: IOutsourcingApplicationsByDate[]
        }>()
    const [forceRender, setForceRender] = useState(0)
    // console.log('newTableRows', newTableRows)
    // console.log('selectedEmployees', selectedEmployees)
    console.log('applicationEmployeesByDate', applicationEmployeesByDate)

    console.log('----------------newTableRows', newTableRows)
    useEffect(() => {
        setApplicationEmployeesByDate({
            ...stateOutsourcing.applicationEmpoyeesByDate,
        })
    }, [stateOutsourcing.applicationEmpoyeesByDate, props.visible])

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
        setForceRender((prev) => prev + 1) // принудительно рендерю ячейки таблицы для корректной отработки назначений
    }, [selectedDataEmployeesTable])

    const checkEmployeeOtherTasks = (
        date: string,
        timeStart: string,
        timeEnd: string,
        employeeGuid: string,
        guidStringTask: string
    ) => {
        const result: {
            isFreeEmployee: boolean
            employee: string
            otherTasks: {
                shop: string
                typeWork: string
                direction: string
            }[]
        } = { isFreeEmployee: false, employee: '', otherTasks: [] }
        if (!applicationEmployeesByDate) {
            return result
        }

        const dateMatches: IOutsourcingApplicationsByDate[] = []
        for (let d in applicationEmployeesByDate) {
            if (applicationEmployeesByDate[d]) {
                const tempDateMatches = applicationEmployeesByDate[d].filter(
                    (emp) => {
                        return emp.date === date
                    }
                )
                dateMatches.push(...tempDateMatches)
            }
        }
        if (dateMatches.length > 0) {
            for (let task of dateMatches) {
                if (
                    task.guidEmployee === employeeGuid &&
                    task.guidStringTask !== guidStringTask
                ) {
                    const timeOverlap = checkTimeCrossing(
                        task.timeStart,
                        task.timeEnd,
                        timeStart,
                        timeEnd
                    )
                    if (timeOverlap) {
                        result.isFreeEmployee = true
                        result.employee = task.employee

                        result.otherTasks.push({
                            shop: task.shop,
                            typeWork: task.typeWork,
                            direction: task.direction,
                        })
                    }
                }
            }
        } else {
            return result
        }
        return result
    }

    const updatedTableRows = (
        record: IOutsourcingApplicationsTableRow,
        data: IOutsourcingApplications,
        isAssigned: boolean
    ): boolean => {
        let currIsAssigned = isAssigned
        let isUpdated = false // Флаг, что произошли изменения

        const totalFactAndPlan = newTableRows[0].outsourcingApplication.reduce(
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
        const updatedOutsourcingApplication =
            newTableRows[0].outsourcingApplication.map((app) => {
                // Проверяем совпадение даты и задачи
                if (
                    app.date === data.date &&
                    app.guidTask === data.guidTask &&
                    !isUpdated
                ) {
                    if (!currIsAssigned) {
                        if (app.countPlan > app.countFact) {
                            isUpdated = true
                            // Добавляем сотрудника
                            openNotification(
                                'info',
                                'Добавлен',
                                'Сотрудник добавлен'
                            )
                            currIsAssigned = true
                            return {
                                ...app,
                                countFact: app.countFact + 1,
                                employee: record.employee,
                                guidEmployee: record.employeeGuid,
                                employeeGuid: record.employeeGuid,
                            }
                        } else if (
                            totalFactAndPlan.totalPlan <=
                            totalFactAndPlan.totalFact
                        ) {
                            currIsAssigned = false
                            isUpdated = true
                            openNotification(
                                'info',
                                'Ошибка',
                                'Нельзя добавить сотрудника к заявке, т.к. максимальное количество сотрудников достигнуто'
                            )
                            return app
                        } else {
                            return app
                        }
                    } else {
                        // Удаляем сотрудника
                        openNotification('info', 'Удален', 'Сотрудник удален')
                        currIsAssigned = false
                        isUpdated = true
                        return {
                            ...app,
                            countFact: app.countFact - 1,
                            employee: '',
                            guidEmployee: '',
                            employeeGuid: '',
                        }
                    }
                } else {
                    return app
                }
            })
        console.log(
            'updatedOutsourcingApplication',
            updatedOutsourcingApplication
        )

        const updatedNewTableRows = newTableRows.map((row) => ({
            ...row,
            outsourcingApplication: updatedOutsourcingApplication,
        }))
        setNewTableRows(updatedNewTableRows)
        return currIsAssigned
    }

    const updatedApplicationEmployeesByDate = (
        record: IOutsourcingApplicationsTableRow,
        data: IOutsourcingApplications,
        isAssigned: boolean
    ): void => {
        if (!applicationEmployeesByDate) return applicationEmployeesByDate

        const updatedState = structuredClone(applicationEmployeesByDate)

        if (updatedState[data.date]) {
            for (let emp in updatedState[data.date]) {
                if (
                    updatedState[data.date][emp].guidStringTask ===
                    data.guidStringTask
                ) {
                    if (isAssigned) {
                        if (
                            updatedState[data.date][emp].guidEmployee === '' &&
                            updatedState[data.date][emp].employee === ''
                        ) {
                            updatedState[data.date][emp].employee =
                                record.employee
                            updatedState[data.date][emp].guidEmployee =
                                record.employeeGuid
                            updatedState[data.date][emp].countFact++
                        }
                    } else {
                        if (
                            updatedState[data.date][emp].employee ===
                                record.employee ||
                            updatedState[data.date][emp].guidEmployee ===
                                record.employeeGuid
                        ) {
                            updatedState[data.date][emp].employee = ''
                            updatedState[data.date][emp].guidEmployee = ''
                            updatedState[data.date][emp].countFact--
                        }
                    }
                }
            }
        }
        setApplicationEmployeesByDate(updatedState)
    }

    const handleClickEmploymentCell = useCallback(
        (
            record: IOutsourcingApplicationsTableRow,
            data: IOutsourcingApplications,
            isAssigned: boolean
        ): boolean => {
            let currIsAssigned = isAssigned

            // проверяем, есть ли у сотрудника заявки на текущую дату
            const employeeIsFreeData = checkEmployeeOtherTasks(
                data.date,
                data.timeStart,
                data.timeEnd,
                record.employeeGuid,
                data.guidStringTask
            )

            // выводим сообщение если у сотрудника пересечение времени по другим заявкам
            if (employeeIsFreeData.isFreeEmployee) {
                const description = employeeIsFreeData.otherTasks
                    .map((e, index) => {
                        return `${index + 1}. Магазин: ${
                            e.shop
                        } / Направление: ${e.direction} / Вид работы: ${
                            e.typeWork
                        }`
                    })
                    .join(', ')
                openNotification(
                    'info',
                    'Пересечение времени',
                    `Сотрудник ${employeeIsFreeData.employee} назначен по: ${description}`
                )
            } else {
                // если пересечения нет, то добавляем в предварительную заявку
                currIsAssigned = updatedTableRows(record, data, isAssigned)
                updatedApplicationEmployeesByDate(record, data, currIsAssigned)
            }
            return currIsAssigned
        },
        [selectedDataEmployeesTable, newTableRows]
    )
    const changeTableEmployee = (
        employees: { employee: string; employeeGuid: string }[]
    ) => {
        setSelectedEmployees(employees)
    }

    const getColumnsAdd = useCallback(() => {
        const columns: any = []

        let day1 = dayjs(startDate, DateFormat.toStringDDDot).clone()
        let day2 = dayjs(endDate, DateFormat.toStringDDDot).clone()

        while (day1 <= day2) {
            columns.push({
                title: day1.format('DD.MM'),
                className: 'head-dt outsorsing-table__cell',
                align: 'center',
                width: 55,
                children: [
                    {
                        title: getWeekDay(day1.isoWeekday())?.toUpperCase(),
                        align: 'center',
                        className: 'outsourcing-datetd',
                        children: [
                            {
                                dataIndex: day1.format('YYYY-MM-DD'),
                                align: 'center',
                                className:
                                    'outsourcing-datetd outsourcing-datetd_top outsorsing-table__cell',
                                render: (
                                    row: IOutsourcingApplications,
                                    record: IOutsourcingApplicationsTableAddTableRow
                                ) => {
                                    if (row) {
                                        return (
                                            <OutsourcingApplicationRowEmploymentCell
                                                // key={record.employeeGuid}
                                                key={`${record.employeeGuid}-${row.guidTask}-${forceRender}`}
                                                record={record}
                                                row={row}
                                                onClick={(isAssigned) =>
                                                    handleClickEmploymentCell(
                                                        record,
                                                        row,
                                                        isAssigned
                                                    )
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
            day1 = day1.add(1, 'day')
        }
        console.log('columns', columns)
        //@ts-ignore
        return columns
    }, [startDate, endDate, newTableRows, selectedDataEmployeesTable])

    const columns = useMemo(() => {
        return [
            {
                title: 'Сотрудники',
                dataIndex: 'employee',
                align: 'left',
                ellipsis: true,
                className: 'min-width outsorsing-table__shop',
                fixed: 'left',
                width: 150,
            },
            ...getColumnsAdd(),
        ]
    }, [getColumnsAdd])

    const datePickerOnChangeHandler = (date: any, dateString: string[]) => {
        if (date === null) {
            setStartDate(props.startDate)
            setEndDate(props.endDate)
        } else {
            setStartDate(dateString[0])
            setEndDate(dateString[1])
        }
    }

    const resetTableData = () => {
        // setNewTableRows([])
        setSelectedEmployees([])
    }

    // Создаём строку "Итого"
    const summaryRow = useMemo(() => {
        // Инициализируем строку "Итого"
        const totalRow: any = {
            employee: 'Итого',
            outsourcingApplication: [],
        }

        let day1 = dayjs(startDate, DateFormat.toStringDDDot).clone()
        let day2 = dayjs(endDate, DateFormat.toStringDDDot).clone()

        while (day1 <= day2) {
            const currentDate = day1.format('YYYY-MM-DD')

            totalRow.title = day1.format('DD-MM')
            totalRow[day1.format('YYYY-MM-DD')] = day1.format('YYYY-MM-DD')
            // totalRow.render = () => {
            //     return <>--fdsfds--</>
            // }
        }

        return totalRow
    }, [newTableRows, startDate, endDate])

    // Формируем финальный массив строк для таблицы
    const tableRowsWithSummary = useMemo(() => {
        console.log('summaryRow', summaryRow)
        if (selectedEmployees.length > 0) {
            return [...newTableRows, summaryRow]
        }
        return newTableRows
    }, [newTableRows, summaryRow])
    return (
        <OutsourcingApplicationRowAddComponent
            visible={props.visible}
            close={props.close}
            loading={props.loading}
            isDisabledBtnSendEmployees={props.isDisabledBtnSendEmployees}
            applyParameters={props.applyParameters}
            form={props.form}
            changeTableEmployee={changeTableEmployee}
            listEmployees={props.listEmployees}
            addRowRecord={props.addRowRecord}
            // newTableRows={newTableRows}
            newTableRows={tableRowsWithSummary}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            columns={columns}
            resetTableData={resetTableData}
        />
    )
}