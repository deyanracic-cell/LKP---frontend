import { Col, Popover, Row } from 'antd'
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsTableAddTableRow,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import './styles.css'

interface OutsourcingApplicationRowEmploymentCellProps {
    record: IOutsourcingApplicationsTableAddTableRow
    row: IOutsourcingApplications
    // toogleEmploymentCells: (
    //     record: IOutsourcingApplicationsTableRow,
    //     data: IOutsourcingApplications
    // ) => boolean
    onToggle: (value: boolean) => void,
    newTableRows: IOutsourcingApplicationsTableAddTableRow[]
    reset: boolean
}

export const OutsourcingApplicationRowEmploymentCell = ({
    record,
    row: data,
    // toogleEmploymentCells,
    onToggle,
    newTableRows,
    reset,
}: OutsourcingApplicationRowEmploymentCellProps) => {
    const [isAssigned, setIsAssigned] = useState(false)
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )

    const [totalPlannedCount, setTotalPlannedCount] = useState(0)
    const [totalFactCount, setTotalFactCount] = useState(0)
    const [assignedEmployees, setAssignedEmployees] = useState<string[]>([])
    const [applicationEmpoyeesByDate, setApplicationEmpoyeesByDate] = useState<{
        [key: string]: IOutsourcingApplicationsByDate[]
    }>()

    const [isEmployeeAssigned, setIsEmployeeAssigned] = useState(false)

    const filterApplicationsByDateAndTask = (
        record: IOutsourcingApplicationsTableRow,
        data: IOutsourcingApplications
    ): IOutsourcingApplicationsByDate[] => {
        let filteredApplications: IOutsourcingApplicationsByDate[] = []
        if (applicationEmpoyeesByDate)
            if (applicationEmpoyeesByDate[data.date]) {
                filteredApplications = applicationEmpoyeesByDate[
                    data.date
                ].filter((r) => {
                    if (
                        r.directionId == record.directionId &&
                        r.typeWorkId === record.typeWorkId &&
                        r.date === data.date &&
                        r.guidTask === data.guidTask &&
                        r.timeStart === data.timeStart &&
                        r.timeEnd === data.timeEnd &&
                        r.gender === data.gender &&
                        r.shopId === record.shopId
                    ) {
                        return r
                    }
                })
            }
        return filteredApplications
    }

    const findAssignedEmployee = (
        record: IOutsourcingApplicationsTableAddTableRow,
        data: IOutsourcingApplications
    ) => {
        // console.log('findAssignedEmployee record', record)
        // console.log('findAssignedEmployee data', data)

        const isAssigned = record.outsourcingApplication.some(
            (emp: any) =>
                (emp.employeeGuid === record.employeeGuid ||
                    emp.guidEmployee === record.employeeGuid) &&
                emp.date === data.date
        )
        setIsEmployeeAssigned(isAssigned)
    }
    useEffect(() => {
        findAssignedEmployee(record, data)
    }, [])

    useEffect(() => {
        setApplicationEmpoyeesByDate(
            JSON.parse(
                JSON.stringify(stateOutsourcing.applicationEmpoyeesByDate)
            )
        )
    }, [stateOutsourcing.applicationEmpoyeesByDate, reset])
    useEffect(() => {
        if (applicationEmpoyeesByDate) {
            const filteredEmployees = filterApplicationsByDateAndTask(
                record,
                data
            )
            if (filteredEmployees.length > 0) {
                setTotalPlannedCount(() =>
                    filteredEmployees.reduce(
                        (acc, curr) => acc + curr.countPlan,
                        0
                    )
                )
                setTotalFactCount(
                    () =>
                        filteredEmployees.filter((e) => e.countFact > 0).length
                )
                setAssignedEmployees(() =>
                    filteredEmployees
                        .filter((e) => e.employee !== '')
                        .map((e) => e.employee)
                        .sort()
                )
            }
        }
    }, [
        // filterApplicationsByDateAndTask,
        applicationEmpoyeesByDate,
        newTableRows,
        isEmployeeAssigned,
    ])

    // const handleClickEmploymentCell = () => {
    //     const isAssigned = toogleEmploymentCells(record, data)
    //     // console.log('click isAssigned', isAssigned)
    //     // console.log('click record', record)
    //     // console.log('click data', data)

    //     setIsEmployeeAssigned(isAssigned)
    //     setApplicationEmpoyeesByDate((prev) => {
    //         if (!prev) return prev

    //         // Глубокая копия `prev`, чтобы избежать мутации состояния
    //         const updatedState = JSON.parse(JSON.stringify(prev))

    //         if (updatedState[data.date]) {
    //             for (let emp in updatedState[data.date]) {
    //                 if (
    //                     updatedState[data.date][emp].guidStringTask ===
    //                     data.guidStringTask
    //                 ) {
    //                     if (isAssigned) {
    //                         if (
    //                             updatedState[data.date][emp].guidEmployee ===
    //                                 '' &&
    //                             updatedState[data.date][emp].employee === ''
    //                         ) {
    //                             updatedState[data.date][emp].employee =
    //                                 record.employee
    //                             updatedState[data.date][emp].guidEmployee =
    //                                 record.employeeGuid
    //                             updatedState[data.date][emp].countFact++
    //                             return updatedState
    //                         }
    //                     } else {
    //                         if (
    //                             updatedState[data.date][emp].employee ===
    //                                 record.employee ||
    //                             updatedState[data.date][emp].guidEmployee ===
    //                                 record.employeeGuid
    //                         ) {
    //                             updatedState[data.date][emp].employee = ''
    //                             updatedState[data.date][emp].guidEmployee = ''
    //                             updatedState[data.date][emp].countFact--
    //                             return updatedState
    //                         }
    //                     }
    //                 }
    //             }
    //         }
    //         return updatedState
    //     })
    // }
    const handleCellClick = () => {
        onToggle(!isAssigned)
        setIsAssigned(!isAssigned)
    }
    console.log('applicationEmpoyeesByDate', applicationEmpoyeesByDate)

    return (
        <Row
            onClick={handleCellClick}
            gutter={[0, 0]}
            justify={'center'}
            align={'middle'}
            className={'outsourcingApplicationRowEmploymentCell__row'}
        >
            <Popover
                // className={`outsourcing-td ${
                //     isEmployeeAssigned
                //         ? 'outsourcing-satisfied'
                //         : 'outsourcing-not-satisfied'
                // }`}
                className={`outsourcing-td ${
                    isAssigned
                        ? 'outsourcing-satisfied'
                        : 'outsourcing-not-satisfied'
                }`}
                content={assignedEmployees.map((e) => (
                    <div>{e}</div>
                ))}
                title={'Назначен сотрудник:'}
            >
                {/* <Col span={24} style={{ height: '100%', width: '100%' }}>
                    {totalPlannedCount}/{totalFactCount} 
                </Col>
                <Col span={24}>
                    {dayjs(data.timeStart, 'HH:mm:ss').format('HH')}-
                    {dayjs(data.timeEnd, 'HH:mm:ss').format('HH')}
                </Col> */}
            </Popover>
        </Row>
    )
}
