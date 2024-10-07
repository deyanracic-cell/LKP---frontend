import { Col, Popover, Row, Spin } from "antd"
import { outsourcingApi } from "api/outsourcing/api"
import { IOutsourcingApplications, IOutsourcingApplicationsTableRow } from "api/outsourcing/types"
import dayjs from "dayjs"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"

interface EmployeeEmploymentCellProps {
    record: IOutsourcingApplicationsTableRow
    row: IOutsourcingApplications
    visibleAddDay: boolean
    getPopover: (row: IOutsourcingApplications) => any
    clickApplicationAddDay: (
        record: IOutsourcingApplicationsTableRow,
        row: IOutsourcingApplications
    ) => void
}

export const EmployeeEmploymentCell = ({
    record,
    row: data,
    visibleAddDay,
    getPopover,
    clickApplicationAddDay,
}: EmployeeEmploymentCellProps) => {
    // console.log(data)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const {
        data: dataApplicationEmployees,
        isFetching: loadingApplicationEmployees,
    } = outsourcingApi.endpoints.getOtsourcingApplicationDayEmployees.useQuery(
        {
            supplierCode: currentSupplier.id,
            store: record?.shopId,
            direction: record?.directionId,
            typeWork: record?.typeWorkId,
            date: data?.date ? dayjs(data?.date).format() : '',
            guidTask: data?.guidTask,
        },
        {
            skip: !visibleAddDay && !data,
            refetchOnMountOrArgChange: true,
        }
    )

    const countFact =
        dataApplicationEmployees?.data?.filter(
            (epmloyee) => epmloyee.employeeGuid !== ''
        ).length ?? 0
    const countPlan = dataApplicationEmployees?.data.length ?? 0
    return (
        <Spin spinning={loadingApplicationEmployees} delay={300}>
            <Row
                onClick={() => clickApplicationAddDay(record, data)}
                gutter={[0, 0]}
                justify={'center'}
                className={`outsourcing-td ${
                    countPlan === countFact
                        ? 'outsourcing-satisfied'
                        : 'outsourcing-not-satisfied'
                } ${
                    countFact > 0 && data.changePlan
                        ? 'outsourcing-change-plan'
                        : ''
                }`}
            >
                <Popover
                    content={getPopover(data)}
                    title={'Назначен сотрудник:'}
                >
                    <Col span={24}>
                        {countPlan}/{countFact}
                    </Col>
                    <Col span={24}>
                        {dayjs(data.timeStart, 'HH:mm:ss').format('HH')}-
                        {dayjs(data.timeEnd, 'HH:mm:ss').format('HH')}
                    </Col>
                </Popover>
            </Row>
        </Spin>
    )
}