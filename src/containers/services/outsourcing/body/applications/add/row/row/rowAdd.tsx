import {
    DateFormat,
    OutsourcingApplicationRowAddProps,
} from 'types'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getWeekDay } from 'modules/weeksday'
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsTableAddTableRow,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types'
import { OutsourcingApplicationRowAddComponent } from 'components/services/outsourcing/body/applications/add/row/row'
import { OutsourcingApplicationRowEmploymentCell } from './rowEmploymentCell'

export const OutsourcingApplicationRowAdd: React.FC<
    OutsourcingApplicationRowAddProps
> = (props) => {
    const [startDate, setStartDate] = useState(props.startDate)
    const [endDate, setEndDate] = useState(props.endDate)
    const [columnsAdd, setColumnsAdd] = useState([])
    const [selectedEmployees, setSelectedEmployees] = useState<{employee: string, employeeGuid: string}[]>([])
    const [newTableRows, setNewTableRows] = useState<
        IOutsourcingApplicationsTableAddTableRow[]
    >([])
    console.log('newTableRows', newTableRows)
    
    // useEffect(() => {
    //     const tableList: any = []
    //     if (selectedEmployees.length > 0) {
    //         selectedEmployees.forEach((emp) => {
    //             const table = {
    //                 ...props.addRowRecord,
    //                 employee: emp.employee,
    //                 employeeGuid: emp.employeeGuid,
    //             }
    //             tableList.push(table)
    //         })
    //     }
    //     setNewTableRows(tableList)
    //     getColumnsAdd()
    // }, [props.startDate, props.endDate, props.addRowRecord, selectedEmployees])
    useEffect(() => {
        const tableList = selectedEmployees.map((emp => {
            return {
               ...props.addRowRecord,
                employee: emp.employee,
                employeeGuid: emp.employeeGuid,
            }
        }))
        setNewTableRows(tableList)
        // getColumnsAdd()
    }, [props.addRowRecord, selectedEmployees])

    // const toogleEmploymentCells = (
    //     row: IOutsourcingApplicationsTableRow,
    //     data: IOutsourcingApplications
    // ):boolean => {
    //     let res = false;
    //     setNewTableRows((prevTableRows) => {
    //         const isAssignedEmployee = row.outsourcingApplication
    //             .filter((app) => app.date === data.date)
    //             .some((app) => app.guidEmployee === row.employeeGuid)
    //         if (isAssignedEmployee) {
    //             const applicationsRow = row.outsourcingApplication.map(
    //                 (app) => {
    //                     if (
    //                         app.date === data.date &&
    //                         app.guidStringTask === data.guidStringTask
    //                     ) {
    //                         res = false
    //                         if (app.guidEmployee === row.employeeGuid) {
    //                             return {
    //                                 ...app,
    //                                 employeeGuid: '',
    //                                 employee: '',
    //                                 countFact:
    //                                     app.countFact > 0
    //                                         ? app.countFact - 1
    //                                         : app.countFact,
    //                                 guidEmployee: '',
    //                             }
    //                         }
    //                         return app
    //                     }
    //                     return app
    //                 }
    //             )
    //             const updatedRow = prevTableRows.map((row) => {
    //                 if(row[data.date]) {
    //                     const currentDate = row[data.date]
    //                     return {
    //                         ...row,
    //                         // [data.date]: {
    //                         //     ...row[data.date],
    //                         //     employee: currentDate.employee,
    //                         //     guidEmployee: currentDate.employeeGuid,
    //                         // }, 
    //                         outsourcingApplication: applicationsRow,
    //                     }

    //                 }
    //                 return ({
    //                 ...row,
    //                 outsourcingApplication: applicationsRow,
    //                 })
    //             })
    //             return updatedRow
    //         } else {
    //             let conditionMet = false;
    //             const applicationsRow = row.outsourcingApplication.map(
    //                 (app) => {
    //                     if (app.date === data.date && app.guidStringTask === data.guidStringTask) {
    //                         if (app.guidEmployee === '' && !conditionMet) {
    //                             conditionMet = true;
    //                             res = true;
    //                             return {
    //                                 ...app,
    //                                 // [data.date]: {
    //                                 //     ...app,
    //                                 //     guidEmployee: row.employeeGuid,
    //                                 //     employee: row.employee,
    //                                 // },
    //                                 employeeGuid: row.employeeGuid,
    //                                 employee: row.employee,
    //                                 guidEmployee: row.employeeGuid,
    //                                 countFact:
    //                                     app.countPlan > app.countFact
    //                                         ? app.countFact + 1
    //                                         : app.countFact,
                                            
    //                             }
    //                         }
    //                         return app
    //                     }
    //                     return app
    //                 }
    //             )

    //             const updatedRow = prevTableRows.map((row) => ({
    //                 ...row,
    //                 outsourcingApplication: applicationsRow,
    //             }))
    //             return updatedRow
    //         }
    //     })
    //     return res
    // }
    const handleClickEmploymentCell = (
        record: IOutsourcingApplicationsTableRow,
        data: IOutsourcingApplications,
        isAssigned: boolean
    ) => {
        setNewTableRows((prevTableRows) => {
            const updatedRows = prevTableRows.map((row) => {
                if(row.employeeGuid === record.employeeGuid) {
                    return {
                        ...row,
                        outsourcingApplication: row.outsourcingApplication.map(app => 
                            app.date === data.date && app.guidStringTask === data.guidStringTask ? 
                                {
                                    ...app,
                                    countFact: isAssigned ? app.countFact + 1 : Math.max(app.countFact - 1, 0),
                                    employee: isAssigned ? record.employeeGuid : '',
                                    guidEmployee: isAssigned ? record.guidEmployee : '',
                                    employeeGuid: isAssigned? record.guidEmployee : '',
                                }
                                :
                                app
                            )
                    }
                }
                return row
            })
            return updatedRows
        })
    }

    const changeTableEmployee = (
        employees: { employee: string; employeeGuid: string }[]
    ) => {
        setSelectedEmployees(employees)
    }

    console.log('selectedEmployees', selectedEmployees)

    // const getColumns = useMemo(() => {
    //     return [
    //         {
    //             title: 'Сотрудники',
    //             dataIndex: 'employee',
    //             align: 'left',
    //             ellipsis: true,
    //             className: 'min-width outsorsing-table__shop',
    //             fixed: 'left',
    //             width: 150,
    //         },
    //         ...columnsAdd,
    //     ]
    // }, [columnsAdd, selectedEmployees])

    const getColumnsAdd = useCallback(() => {
        const columns: any = []

        let day1 = dayjs(startDate, DateFormat.toStringDDDot).clone()
        let day2 = dayjs(endDate, DateFormat.toStringDDDot).clone()
        let index = 0;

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
                                                onToggle={(isAssigned) =>
                                                    handleClickEmploymentCell(record, row, isAssigned)
                                                }
                                                newTableRows={newTableRows}
                                                reset={props.visible} // для сброса данных на дефолт при открытии/закрытии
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

    const colums = useMemo(() => {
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
            deleteEmployeeByIndex={props.deleteEmployeeByIndex}
            datePickerOnChangeHandler={datePickerOnChangeHandler}
            columns={colums}
            resetTableData={resetTableData}
        />
    )
}