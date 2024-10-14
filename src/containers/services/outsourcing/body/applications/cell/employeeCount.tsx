import { Col, Popover, Row } from 'antd'
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'


interface EmployeeEmploymentCellProps {
    record: IOutsourcingApplicationsTableRow
    row: IOutsourcingApplications
    clickApplicationAddDay: (
        record: IOutsourcingApplicationsTableRow,
        row: IOutsourcingApplications
    ) => void
}

export const EmployeeEmploymentCell = ({
    record,
    row: data,
    clickApplicationAddDay,
}:
EmployeeEmploymentCellProps) => {
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const [totalPlannedCount, setTotalPlannedCount] = useState(0)
    const [totalFactCount, setTotalFactCount] = useState(0)
    const [assignedEmployees, setAssignedEmployees] = useState<string[]>([])

    const filterApplicationsByDateAndTask = useMemo(
        () =>
            (
                record: IOutsourcingApplicationsTableRow,
                data: IOutsourcingApplications
            ): IOutsourcingApplicationsByDate[] => {
                let filteredApplications: IOutsourcingApplicationsByDate[] = []

                if (stateOutsourcing.applicationEmpoyeesByDate[data.date]) {
                    filteredApplications =
                        stateOutsourcing.applicationEmpoyeesByDate[
                            data.date
                        ].filter((r) => {
                            if (
                                r.directionId == record.directionId &&
                                r.typeWorkId === record.typeWorkId &&
                                r.date === data.date &&
                                r.guidTask === data.guidTask
                            ) {
                                return r
                            }
                        })
                }
                return filteredApplications
            },
        [stateOutsourcing.applicationEmpoyeesByDate, record, data]
    )
    useEffect(() => {
        if (stateOutsourcing.applicationEmpoyeesByDate) {
            const filteredEmployees = filterApplicationsByDateAndTask(
                record,
                data
            )
            setTotalPlannedCount(() =>
                filteredEmployees.reduce((acc, curr) => acc + curr.countPlan, 0)
            )
            setTotalFactCount(
                () => filteredEmployees.filter((e) => e.countFact > 0).length
            )
            setAssignedEmployees(() =>
                filteredEmployees
                    .filter((e) => e.employee !== '')
                    .map((e) => e.employee)
                    .sort()
            )
        }
    }, [filterApplicationsByDateAndTask])

    if (totalFactCount > 0 && totalFactCount !== totalPlannedCount) {
        return (
            <Row
                gutter={[0, 0]}
                justify={'center'}
                align={'middle'}
                onClick={() => clickApplicationAddDay(record, data)}
            >
                <Popover
                    // className={`outsourcing-td ${
                    //     totalPlannedCount === totalFactCount
                    //         ? 'outsourcing-satisfied'
                    //         : 'outsourcing-not-satisfied'
                    // } ${
                    //     totalFactCount > 0 && data.changePlan
                    //         ? 'outsourcing-change-plan'
                    //         : ''
                    // }`}
                    className={`outsourcing-td ${
                        totalPlannedCount === totalFactCount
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

                <Popover
                    className={'outsourcing-td outsourcing-satisfied'}
                    content={assignedEmployees.map((e) => (
                        <div>{e}</div>
                    ))}
                    title={'Назначен сотрудник:'}
                >
                    <Col span={24}>
                        {totalFactCount}/{totalFactCount}
                    </Col>
                    <Col span={24}>
                        {dayjs(data.timeStart, 'HH:mm:ss').format('HH')}-
                        {dayjs(data.timeEnd, 'HH:mm:ss').format('HH')}
                    </Col>
                </Popover>
                {data.changePlan && (
                    <Popover
                        className={'outsourcing-td outsourcing-change-plan'}
                        content={assignedEmployees.map((e) => (
                            <div>{e}</div>
                        ))}
                        title={'Назначен сотрудник:'}
                    >
                        <Col span={24}>
                            {totalFactCount}/{totalFactCount}
                        </Col>
                        <Col span={24}>
                            {dayjs(data.timeStart, 'HH:mm:ss').format('HH')}-
                            {dayjs(data.timeEnd, 'HH:mm:ss').format('HH')}
                        </Col>
                    </Popover>
                )}
            </Row>
        )
    }

    return (
        <Row
            onClick={() => clickApplicationAddDay(record, data)}
            gutter={[0, 0]}
            justify={'center'}
            align={'middle'}
            className={'outsourcing-td-v100'}
        >
            <Popover
                className={`outsourcing-td-h100 ${
                    totalPlannedCount === totalFactCount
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
            {data.changePlan && (
                <Popover
                    className={'outsourcing-td-h100 outsourcing-change-plan'}
                    content={assignedEmployees.map((e) => (
                        <div>{e}</div>
                    ))}
                    title={'Назначен сотрудник:'}
                >
                    <Col span={24}>
                        {totalFactCount}/{totalFactCount}
                    </Col>
                    <Col span={24}>
                        {dayjs(data.timeStart, 'HH:mm:ss').format('HH')}-
                        {dayjs(data.timeEnd, 'HH:mm:ss').format('HH')}
                    </Col>
                </Popover>
            )}
        </Row>
    )
}
