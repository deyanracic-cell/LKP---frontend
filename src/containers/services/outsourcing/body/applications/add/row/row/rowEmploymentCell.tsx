import { Col, Popover, Row } from 'antd'
import {
    IOutsourcingAddDayInfo,
    IOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsTableAddTableRow,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

interface OutsourcingApplicationRowEmploymentCellProps {
    record: IOutsourcingApplicationsTableAddTableRow
    row: IOutsourcingApplications
    toogleEmploymentCells: (
        record: IOutsourcingApplicationsTableRow,
        data: IOutsourcingApplications
    ) => boolean
    newTableRows: IOutsourcingApplicationsTableAddTableRow[]
}

export const OutsourcingApplicationRowEmploymentCell = ({
    record,
    row: data,
    toogleEmploymentCells,
    newTableRows,
}: OutsourcingApplicationRowEmploymentCellProps) => {
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )

    const [totalPlannedCount, setTotalPlannedCount] = useState(0)
    const [totalFactCount, setTotalFactCount] = useState(0)
    const [assignedEmployees, setAssignedEmployees] = useState<string[]>([])
    const [dataAddDay, setDataAddDay] = useState<IOutsourcingAddDayInfo>(
        {} as IOutsourcingAddDayInfo
    )

    const [applicationEmpoyeesByDate, setApplicationEmpoyeesByDate] = useState<{[key: string]: IOutsourcingApplicationsByDate[]}>()

    const [isEmployeeAssigned, setIsEmployeeAssigned] = useState(false)

    // const filterApplicationsByDateAndTask = useMemo(
    //     () =>
    //         (
    //             record: IOutsourcingApplicationsTableRow,
    //             data: IOutsourcingApplications
    //         ): IOutsourcingApplicationsByDate[] => {
    //             let filteredApplications: IOutsourcingApplicationsByDate[] = []
    //             if (stateOutsourcing.applicationEmpoyeesByDate[data.date]) {
    //                 filteredApplications =
    //                     stateOutsourcing.applicationEmpoyeesByDate[
    //                         data.date
    //                     ].filter((r) => {
    //                         if (
    //                             r.directionId == record.directionId &&
    //                             r.typeWorkId === record.typeWorkId &&
    //                             r.date === data.date &&
    //                             r.guidTask === data.guidTask &&
    //                             r.timeStart === data.timeStart &&
    //                             r.timeEnd === data.timeEnd &&
    //                             r.gender === data.gender &&
    //                             r.shopId === record.shopId
    //                         ) {
    //                             return r
    //                         }
    //                     })
    //             }
    //             return filteredApplications
    //         },
    //     [
    //         stateOutsourcing.applicationEmpoyeesByDate,
    //         record,
    //         data,
    //     ]
    // )


    const filterApplicationsByDateAndTask = (
                record: IOutsourcingApplicationsTableRow,
                data: IOutsourcingApplications
            ): IOutsourcingApplicationsByDate[] => {
                let filteredApplications: IOutsourcingApplicationsByDate[] = []
                if (applicationEmpoyeesByDate)
                    if (applicationEmpoyeesByDate[data.date]) {
                        filteredApplications =
                            stateOutsourcing.applicationEmpoyeesByDate[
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
        setApplicationEmpoyeesByDate(stateOutsourcing.applicationEmpoyeesByDate)
    }, [stateOutsourcing.applicationEmpoyeesByDate])
    useEffect(() => {
        if (applicationEmpoyeesByDate) {
            const filteredEmployees = filterApplicationsByDateAndTask(
                record,
                data
            )
            if (filteredEmployees.length > 0) {
                const {
                    shopId,
                    directionId,
                    typeWorkId,
                    timeStart,
                    timeEnd,
                    gender,
                    guidTask,
                    date,
                    guidStringTask,
                    direction,
                    typeWork,
                    shop,
                } = filteredEmployees[0]
                setDataAddDay({
                    shopId,
                    directionId,
                    typeWorkId,
                    timeStart,
                    timeEnd,
                    gender,
                    guidTask,
                    date,
                    guidStringTask,
                    direction,
                    typeWork,
                    shop,
                })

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

    const handleClickEmploymentCell = () => {
        const isAssigned = toogleEmploymentCells(record, data)
        console.log('click isAssigned', isAssigned)
        console.log('click record', record)
        console.log('click data', data)

        setIsEmployeeAssigned(isAssigned)
        setApplicationEmpoyeesByDate((prev) => {
            if(prev){
                if(prev[data.date]){
                    if(isAssigned) {
                        for (let emp in prev[data.date]){
                            if(prev[data.date][emp].guidStringTask === data.guidStringTask){
                                if(prev[data.date][emp].guidEmployee === '' && prev[data.date][emp].employee === '') {
                                    prev[data.date][emp].employee = record.employee
                                    prev[data.date][emp].guidEmployee =
                                        record.employeeGuid
                                    prev[data.date][emp].countFact++;
                                    return prev
                                }
                            }
                        }
                    } else {
                                                            console.log('///0')

                        for (let emp in prev[data.date]){
                            if(prev[data.date][emp].guidStringTask === data.guidStringTask){
                                                                    console.log(
                                                                        '///1'
                                                                    )

                                if(prev[data.date][emp].employee === record.employee || prev[data.date][emp].guidEmployee === record.employeeGuid) {
                                    console.log('///2')
                                    prev[data.date][emp].employee = ''
                                    prev[data.date][emp].guidEmployee = ''
                                    prev[data.date][emp].countFact--;
                                    return prev
                                }
                            }
                        }
                    }
                }
            }
            return prev
        })
    }
    console.log('applicationEmpoyeesByDate', applicationEmpoyeesByDate)

    return (
        <Row
            onClick={handleClickEmploymentCell}
            gutter={[0, 0]}
            justify={'center'}
            align={'middle'}
            className={'outsourcing-td-v100'}
        >
            <Popover
                className={`outsourcing-td ${
                    isEmployeeAssigned
                        ? 'outsourcing-satisfied'
                        : 'outsourcing-not-satisfied'
                }`}
                content={assignedEmployees.map((e) => (
                    <div>{e}</div>
                ))}
                title={'Назначен сотрудник:'}
            >
                <Col span={24}>
                    {totalPlannedCount}/{totalFactCount}
                </Col>
                <Col span={24}>
                    {dayjs(data.timeStart, 'HH:mm:ss').format('HH')}-
                    {dayjs(data.timeEnd, 'HH:mm:ss').format('HH')}
                </Col>
            </Popover>
        </Row>
    )
}
