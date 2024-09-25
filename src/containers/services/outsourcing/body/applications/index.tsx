import { useEffect, useState } from 'react'
import { Col, Popover, Row } from 'antd'
import {
    applicationEmpoyeeInfo,
    DateFormat,
    IOutsourcingApplicationsContainerProps,
} from 'types'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'
import { useAppDispatch } from 'redux/store'
import { outsourcingApi } from 'api/outsourcing/api'
import { getWeekDay } from 'modules/weeksday'
import {
    IOutsourcingApplications,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types'
import { OutsourcingApplicationsComponent } from 'components/services/outsourcing/body/applications'
import { outsourcingActions } from 'redux/actions'
import dayjs from 'dayjs'
import { OutsourcingApplicationRowAddContainer } from './add/row'
import { OutsourcingApplicationDayAddContainer } from './add/day'

export const OutsourcingApplicationsContainer: React.FC<
    IOutsourcingApplicationsContainerProps
> = (props) => {
    const dispatch = useAppDispatch()
    const stateOutsourcing = useSelector(
        (state: IRootState) => state.outsourcing
    )
    const stateCommon = useSelector((state: IRootState) => state.common)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const [columnsAdd, setColumnsAdd] = useState([])
    const [addRowRecord, setAddRowRecord] = useState(
        {} as IOutsourcingApplicationsTableRow
    )
    const [visibleAddRow, setVisibleAddRow] = useState(false)
    const [visibleAddDay, setVisibleAddDay] = useState(false)
    const [addDayRecord, setAddDayRecord] = useState(
        {} as {
            record: IOutsourcingApplicationsTableRow
            data: IOutsourcingApplications
        }
    )

    const getApplicationEmployees = (
        data?: IOutsourcingApplicationsTableRow[]
    ) => {
        const res: applicationEmpoyeeInfo[] = []
        if (!data) {
            return res
        }
        data.forEach((row, i) => {
            row.outsourcingApplication.forEach((app_row, ii) => {
                res.push({
                    employee: app_row.employee,
                    guidEmployee: app_row.guidEmployee,
                    guidStringTask: app_row.guidStringTask,
                    date: app_row.date,
                })
            })
        })
        return res
    }

    useEffect(() => {
        getColumnsAdd()
    }, [stateOutsourcing])

    const {
        data: dataApi,
        refetch: refreshTableApplications,
        isFetching: loadingApplications,
    } = outsourcingApi.endpoints.getOtsourcingApplications.useQuery({
        supplierCode: currentSupplier.id,
        dateFrom: dayjs(
            stateOutsourcing.period.startDate,
            DateFormat.toStringDDDot
        ).format(),
        dateTo: dayjs(
            stateOutsourcing.period.endDate,
            DateFormat.toStringDDDot
        ).format(),
        stores:
            stateCommon.checkStores.length !==
            stateCommon.availableStores.length
                ? stateCommon.checkStores.map((param) => param.id).join(',')
                : 'None',
    })

    useEffect(() => {
        if (stateOutsourcing.reloadApplications) {
            refreshTableApplications()
            dispatch(outsourcingActions.setReloadApplications(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateOutsourcing.reloadApplications])

    const getPopover = (
        row: IOutsourcingApplications,
    ) => {
        const filterData = stateOutsourcing.applicationEmpoyees?.filter(
            (r) => row.countFact > 0 && r.date === row.date
        )
        const res  = [...new Set(filterData.map(r => r.employee))]

        
        return res.map((employee) => {
            return employee ? <div>{employee}</div> : <></>
        })
    }

    const getColumnsAdd = () => {
        const columns: any = []
        const daillyTotals: { [key: string] : {countFact: number, countPlan: number}} = {}

        let day1 = dayjs(
            stateOutsourcing.period.startDate,
            DateFormat.toStringDDDot
        ).clone()
        let day2 = dayjs(
            stateOutsourcing.period.endDate,
            DateFormat.toStringDDDot
        ).clone()

        stateOutsourcing.applicationEmpoyees.forEach((application) => {
            if(!daillyTotals[application.date]) {
                daillyTotals[application.date] = { countFact: 0, countPlan: 0 }
            }
            if(application.employee.length > 0) {
                daillyTotals[application.date].countFact ++;
                daillyTotals[application.date].countPlan ++;
            }
            daillyTotals[application.date].countPlan++;
        })

        while (day1 <= day2) {
            const dateKey = day1.format('YYYY-MM-DD');
            const dayTotals = daillyTotals[dateKey] || {countFact: 0, countPlan: 0}
            
            columns.push({
                title: day1.format('DD.MM'),
                className: 'head-dt',
                align: 'center',
                children: [
                    {
                        title: getWeekDay(day1.isoWeekday())?.toUpperCase(),
                        align: 'center',
                        className: 'outsourcing-datetd',
                        children: [
                            {
                                title: `${dayTotals.countPlan}/${dayTotals.countFact}`,
                                dataIndex: day1.format('YYYY-MM-DD'),
                                align: 'center',
                                className: 'outsourcing-datetd',
                                width: 55,
                                render: (
                                    row: IOutsourcingApplications,
                                    record: IOutsourcingApplicationsTableRow
                                ) => {
                                    if (row) {
                                        return (
                                            <Row
                                                onClick={() =>
                                                    clickApplicationAddDay(
                                                        record,
                                                        row
                                                    )
                                                }
                                                gutter={[0, 0]}
                                                justify={'center'}
                                                className={
                                                    row.countFact > 0
                                                        ? 'outsourcing-td outsourcing-satisfied'
                                                        : 'outsourcing-td outsourcing-not-satisfied'
                                                }
                                            >
                                                <Popover
                                                    content={getPopover(row)}
                                                    title={
                                                        'Назначен сотрудник:'
                                                    }
                                                >
                                                    <Col span={24}>
                                                        {row.countFact}/
                                                        {row.countPlan}
                                                    </Col>
                                                    <Col span={24}>
                                                        {dayjs(
                                                            row.timeStart,
                                                            'HH:mm:ss'
                                                        ).format('HH')}
                                                        -
                                                        {dayjs(
                                                            row.timeEnd,
                                                            'HH:mm:ss'
                                                        ).format('HH')}
                                                    </Col>
                                                </Popover>
                                            </Row>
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

        //@ts-ignore
        setColumnsAdd(columns)
    }

    useEffect(() => {
        dispatch(
            outsourcingActions.setApplicationEmployees(
                getApplicationEmployees(dataApi?.data.tableContent)
            )
        )
        // getColumnsAdd()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataApi])

    const clickApplicationAddRow = (
        record: IOutsourcingApplicationsTableRow
    ) => {
        setAddRowRecord(record)
        setVisibleAddRow(true)
    }

    const clickApplicationAddDay = (
        record: IOutsourcingApplicationsTableRow,
        data: IOutsourcingApplications
    ) => {
        setAddDayRecord({ record: record, data: data })
        setVisibleAddDay(true)
    }
    
    return (
        <>
            <OutsourcingApplicationsComponent
                tableContent={dataApi ? dataApi.data.tableContent : []}
                columnsAdd={columnsAdd}
                loading={loadingApplications}
                filterListDirection={dataApi ? dataApi.data.direction : []}
                filterListTypeWork={dataApi ? dataApi.data.typeWork : []}
                filterListShop={dataApi ? dataApi.data.shop : []}
                clickApplicationAddRow={clickApplicationAddRow}
            />
            <OutsourcingApplicationRowAddContainer
                visible={visibleAddRow}
                setVisible={setVisibleAddRow}
                addRowRecord={addRowRecord}
            />
            <OutsourcingApplicationDayAddContainer
                visible={visibleAddDay}
                setVisible={setVisibleAddDay}
                addDayRecord={addDayRecord}
            />
        </>
    )
}
