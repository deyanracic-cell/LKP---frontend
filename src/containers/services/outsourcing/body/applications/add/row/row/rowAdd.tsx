import {
    DateFormat,
    OutsourcingApplicationRowAddProps,
} from 'types'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
    const [columnsAdd, setColumnsAdd] = useState([])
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
    const applicationEmployeesByDateRef: { current: { [key: string]: IOutsourcingApplicationsByDate[] } | undefined } = useRef(applicationEmployeesByDate)
    
    // console.log('newTableRows', newTableRows)
    // console.log('applicationEmployeesByDate', applicationEmployeesByDate)
            // console.log(
            //     'applicationEmployeesByDate!!!!!!',
            //     applicationEmployeesByDate
            // )

            // console.log(
            //     'stateOutsourcing.applicationEmpoyeesByDate!!!!!!',
            //     stateOutsourcing.applicationEmpoyeesByDate
            // )
    useEffect(() => {
        applicationEmployeesByDateRef.current = applicationEmployeesByDate
    }, [applicationEmployeesByDate])
    useEffect(() => {
        const tableList = selectedEmployees.map((emp) => {
            return {
                ...props.addRowRecord,
                employee: emp.employee,
                employeeGuid: emp.employeeGuid,
            }
        })
        setNewTableRows(tableList)
        // getColumnsAdd()
    }, [props.addRowRecord, selectedEmployees])

    useEffect(() => {
        setApplicationEmployeesByDate(
            JSON.parse(
                JSON.stringify(stateOutsourcing.applicationEmpoyeesByDate)
            )
        )
    }, [
        stateOutsourcing.applicationEmpoyeesByDate,
        props.visible,
    ]) 

    const checkEmployeeOtherTasks = (
        date: string,
        timeStart: string,
        timeEnd: string,
        employeeGuid: string,
        guidStringTask: string,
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
    
        if (!applicationEmployeesByDateRef.current) {
            return result
        }

        const dateMatches: IOutsourcingApplicationsByDate[] = []
        for (let d in applicationEmployeesByDateRef.current) {
            if (applicationEmployeesByDateRef.current[d]) {
                const tempDateMatches = applicationEmployeesByDateRef.current[
                    d
                ].filter((emp) => {
                    return emp.date === date
                })
                dateMatches.push(...tempDateMatches)
            }
        }
        if (dateMatches.length > 0) {
            for (let task of dateMatches){
                if(task.guidEmployee === employeeGuid && task.guidStringTask !== guidStringTask){
                    const timeOverlap = checkTimeCrossing(
                        task.timeStart,
                        task.timeEnd,
                        timeStart,
                        timeEnd
                    )
                    if(timeOverlap) {
                        result.isFreeEmployee = true;
                        result.employee = task.employee;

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
    const handleClickEmploymentCell = (
        record: IOutsourcingApplicationsTableRow,
        data: IOutsourcingApplications,
        isAssigned: boolean
    ) => {
        let currIsAssigned = isAssigned 
        console.log('record', record)
        console.log('data', data)
        // console.log('isAssigned', isAssigned)
        
        
        const employeeIsFreeData = checkEmployeeOtherTasks(
            data.date,
            data.timeStart,
            data.timeEnd,
            record.employeeGuid,
            data.guidStringTask,
        )

        if (employeeIsFreeData.isFreeEmployee) {
            const description = employeeIsFreeData.otherTasks.map((e, index) => {
                return `${index + 1}. Магазин: ${e.shop} / Направление: ${e.direction} / Вид работы: ${e.typeWork}` 
            }).join(', ')
            openNotification(
                'info',
                'Пересечение времени',
                `Сотрудник ${employeeIsFreeData.employee} назначен по: ${description}`
            )
        } else {
        setNewTableRows((prevTableRows) => {
            let outsourcingApplication: IOutsourcingApplications[]
            prevTableRows.forEach((row) => {
                if (row.employeeGuid === record.employeeGuid) {
                    let totalFactCount: number = row.outsourcingApplication.reduce((acc, curr) => acc + curr.countFact, 0)
                    let totalPlannedCount: number =
                        row.outsourcingApplication.reduce(
                            (acc, curr) => acc + curr.countPlan,
                            0
                        )
                    outsourcingApplication = row.outsourcingApplication.map(
                        (app) => {
                            if (
                                app.date === data.date &&
                                app.guidStringTask === data.guidStringTask
                            ) {
                                if (!currIsAssigned) {
                                    // if (app.countPlan > app.countFact) {
                                    if (totalPlannedCount > totalFactCount) {
                                        openNotification(
                                            'info',
                                            'Добавлен',
                                            'Сотрудник добавлен'
                                        )
                                        currIsAssigned = !currIsAssigned
                                        return {
                                            ...app,
                                            countFact: app.countFact + 1,
                                            employee: record.employee,
                                            guidEmployee: record.employeeGuid,
                                            employeeGuid: record.employeeGuid,
                                        }
                                    } else {
                                        // console.log(
                                        //     'app.countPlan',
                                        //     app.countPlan
                                        // )
                                        // console.log(
                                        //     'app.countFact',
                                        //     data.countFact
                                        // )

                                        openNotification(
                                            'info',
                                            'Заявка заполнена',
                                            'Свободных мест в заявке нет'
                                        )
                                        return app
                                    }
                                } else {
                                    currIsAssigned = !currIsAssigned
                                    openNotification(
                                        'info',
                                        'Удален',
                                        'Сотрудник удален'
                                    )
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
                        }
                    )
                }
            })
            return prevTableRows.map((row) => ({
                ...row,
                outsourcingApplication: outsourcingApplication,
            }))
        })

        setApplicationEmployeesByDate((prev) => {
            if (!prev) return prev

            const updatedState = { ...prev }

            if (updatedState[data.date]) {
                for (let emp in updatedState[data.date]) {
                    if (
                        updatedState[data.date][emp].guidStringTask ===
                        data.guidStringTask
                    ) {
                        if (currIsAssigned) {
                            if (
                                updatedState[data.date][emp].guidEmployee ===
                                    '' &&
                                updatedState[data.date][emp].employee === ''
                            ) {
                                updatedState[data.date][emp].employee =
                                    record.employee
                                updatedState[data.date][emp].guidEmployee =
                                    record.employeeGuid
                                updatedState[data.date][emp].countFact++
                                return updatedState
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
                                return updatedState
                            }
                        }
                    }
                }
            }
            return updatedState
        })
        return currIsAssigned
        }
        return isAssigned
    }

    const changeTableEmployee = (
        employees: { employee: string; employeeGuid: string }[]
    ) => {
        setSelectedEmployees(employees)
    }

    const getColumnsAdd = useCallback(() => {
        const columns: any = []

        let day1 = dayjs(startDate, DateFormat.toStringDDDot).clone()
        let day2 = dayjs(endDate, DateFormat.toStringDDDot).clone()
        let index = 0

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
                                                key={record.employeeGuid}
                                                record={record}
                                                row={row}
                                                // toogleEmploymentCells={
                                                //     toogleEmploymentCells
                                                // }
                                                onClick={(isAssigned) =>
                                                    handleClickEmploymentCell(
                                                        record,
                                                        row,
                                                        isAssigned
                                                    )
                                                }

                                                newTableRows={newTableRows}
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
            index++
        }

        //@ts-ignore
        // setColumnsAdd(columns)
        return columns
    }, [startDate, endDate])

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
        setNewTableRows([])
    }

    // Создаём строку "Итого" с логикой подсчёта для каждого столбца
    const summaryRow = useMemo(() => {
        const totalRow: any = { employee: 'Итого' }
        newTableRows.forEach((row) => {
            Object.keys(row).forEach((date) => {
                if (date !== 'employee' && date !== 'employeeGuid') {
                    // Пример логики: суммирование значений в столбцах
                    totalRow[date] = (totalRow[date] || 0) + (row[date] ? 1 : 0)
                }
            })
        })
        return totalRow
    }, [newTableRows])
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
            newTableRows={newTableRows}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            columns={columns}
            resetTableData={resetTableData}
        />
    )
}