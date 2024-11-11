import { Col, Popover, Row } from 'antd'
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsTableAddTableRow,
} from 'api/outsourcing/types'
import { useEffect, useState } from 'react'
import './styles.css'
import { openNotification } from 'modules/common'

interface OutsourcingApplicationRowEmploymentCellProps {
    record: IOutsourcingApplicationsTableAddTableRow
    row: IOutsourcingApplications
    onClick: (value: boolean) => boolean
    totalInfo: {
        totalPlanCount: number
        totalFactCount: number
        assignedEmployees: string[]
    }
}

export const OutsourcingApplicationRowEmploymentCell: React.FC<
    OutsourcingApplicationRowEmploymentCellProps
> = ({ record, row: data, onClick, totalInfo }) => {
    // console.log('totalInfo', totalInfo)

    const [isAssigned, setIsAssigned] = useState(false)
    const [
        isDisabledBtnSendEmployees,
        setIsDisabledBtnSendEmployeesBtnSendEmploy,
    ] = useState(false) // временное решения пока не решим проблему с удалением уже назначенных сотрудников
    const [isLineTotal, setIsLineTotal] = useState(false)

    const findAssignedEmployee = (
        record: IOutsourcingApplicationsTableAddTableRow,
        data: IOutsourcingApplications
    ) => {
        // console.log('findAssignedEmployee data', data)

        const isAssigned = record.outsourcingApplication.some(
            (emp: any) =>
                (emp.employeeGuid === record.employeeGuid ||
                    emp.guidEmployee === record.employeeGuid) &&
                emp.date === data.date
        )
        if (record.employee === 'Итого') {
            setIsLineTotal(true)
        } else {
            setIsLineTotal(false)
        }
        // setIsEmployeeAssigned(isAssigned)
        setIsAssigned(isAssigned)
        setIsDisabledBtnSendEmployeesBtnSendEmploy(isAssigned)
    }
    useEffect(() => {
        findAssignedEmployee(record, data)
    }, [record, data])

    const handleCellClick = () => {
        const currentIsAssigned = onClick(isAssigned)
        // if (!isDisabledBtnSendEmployees) {
        //     const currentIsAssigned = onClick(isAssigned)
        //     setIsAssigned(currentIsAssigned)
        // } else {
        //     openNotification(
        //         'info',
        //         'Не доступно!',
        //         'Ранее назначенного сотрудника можно удалить, только по назначению по дню'
        //     )
        // }
    }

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
                    isLineTotal
                        ? 'outsourcingApplicationRowEmploymentCell__total'
                        : isAssigned
                        ? 'outsourcing-satisfied'
                        : 'outsourcing-not-satisfied'
                }`}
                content={totalInfo.assignedEmployees.map((e) => (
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
