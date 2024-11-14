import './styles.css'
import { useCallback, useEffect, useState } from 'react'
import { Spin } from 'antd'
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
    IOutsourcingAddDayInfo,
    IOutsourcingApplications,
    IOutsourcingApplicationsByDate,
    IOutsourcingApplicationsResponse,
    IOutsourcingApplicationsTableRow,
} from 'api/outsourcing/types'
import { OutsourcingApplicationsComponent } from 'components/services/outsourcing/body/applications'
import { outsourcingActions } from 'redux/actions'
import dayjs from 'dayjs'
import { OutsourcingApplicationRowAddContainer } from './add/row'
import { OutsourcingApplicationDayAddContainer } from './add/day'
import { EmployeeEmploymentCell } from './cell/employeeCount'

export const OutsourcingApplicationsContainer: React.FC<
    IOutsourcingApplicationsContainerProps
> = () => {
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
    const [tableContentFiltered, setTableContentFiltered] = useState<
        IOutsourcingApplicationsTableRow[]
    >([])
    const [visibleAddRow, setVisibleAddRow] = useState(false)
    const [visibleAddDay, setVisibleAddDay] = useState(false)
    // const [addDayRecord, setAddDayRecord] = useState(
    //     {} as {
    //         record: IOutsourcingApplicationsTableRow
    //         data: IOutsourcingApplications
    //     }
    // )
    const [addDayRecord, setAddDayRecord] = useState<IOutsourcingAddDayInfo>(
        {} as IOutsourcingAddDayInfo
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

    const {
        data: dataApi,
        isLoading,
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

    const getTableContentFiltered = (
        tableContent: IOutsourcingApplicationsTableRow[]
    ): IOutsourcingApplicationsTableRow[] => {
        if (stateOutsourcing.checkFilterApplicationEmployees.length === 0) {
            return tableContent
        } else {
            const filteredApplications: IOutsourcingApplicationsTableRow[] = []

            tableContent.forEach((row) => {
                const tempRow = {
                    comment: row.comment,
                    direction: row.direction,
                    directionId: row.directionId,
                    gender: row.gender,
                    guidStringTask: row.guidStringTask,
                    key: row.key,
                    outsourcingApplication: [] as IOutsourcingApplications[],
                    shop: row.shop,
                    shopId: row.shopId,
                    typeWork: row.typeWork,
                    typeWorkId: row.typeWorkId,
                }
                row.outsourcingApplication.forEach((application) => {
                    if (
                        stateOutsourcing.checkFilterApplicationEmployees.includes(
                            application.guidEmployee
                        )
                    ) {
                        tempRow.outsourcingApplication.push(application)
                    }
                })

                if (tempRow.outsourcingApplication.length > 0) {
                    const uniqueApplicationsByDate: Record<
                        string,
                        IOutsourcingApplications
                    > = {}

                    tempRow.outsourcingApplication.forEach((app) => {
                        if (!uniqueApplicationsByDate[app.date]) {
                            uniqueApplicationsByDate[app.date] = { ...app }
                        }
                    })
                    filteredApplications.push({
                        ...tempRow,
                        ...uniqueApplicationsByDate,
                    })
                }
            })
            return filteredApplications
        }
    }

    useEffect(() => {
        if (dataApi) {
            const dataApplicationFiltered = getTableContentFiltered(
                dataApi.data.tableContent
            )
            setTableContentFiltered(dataApplicationFiltered)
            dispatch(
                outsourcingActions.setApplicationEmployees(
                    getApplicationEmployees(dataApplicationFiltered)
                )
            )
            dispatch(
                outsourcingActions.setApplicationEmployeesByDate(
                    getGroupEmployeesByDateAndTask(dataApplicationFiltered)
                )
            )
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataApi, dispatch, stateOutsourcing.checkFilterApplicationEmployees])
    const getGroupEmployeesByDateAndTask = (
        // dataApi: IOutsourcingApplicationsResponse | undefined
        dataApplicationFiltered: IOutsourcingApplicationsTableRow[]
    ) => {
        const employeesWithTaskInfo: IOutsourcingApplicationsByDate[] = []
        // dataApi?.data.tableContent.forEach((row) => {
            dataApplicationFiltered.forEach((row) => {
                const taskInfo = {
                    directionId: row.directionId,
                    typeWorkId: row.typeWorkId,
                    shop: row.shop,
                    shopId: row.shopId,
                    key: row.key,
                    direction: row.direction,
                    typeWork: row.typeWork,
                }
                row.outsourcingApplication.forEach((e) => {
                    employeesWithTaskInfo.push({ ...e, ...taskInfo })
                })
            })

        const employeesGroupedByDate: {
            [key: string]: IOutsourcingApplicationsByDate[]
        } = {}
        employeesWithTaskInfo.forEach((row) => {
            if (!employeesGroupedByDate[row.date]) {
                employeesGroupedByDate[row.date] = [{ ...row }]
            } else {
                employeesGroupedByDate[row.date] = [
                    ...employeesGroupedByDate[row.date],
                    { ...row },
                ]
            }
        })
        return employeesGroupedByDate
    }

    useEffect(() => {
        getColumnsAdd()
    }, [stateOutsourcing.applicationEmpoyees, dataApi])

    useEffect(() => {
        if (stateOutsourcing.reloadApplications) {
            refreshTableApplications()
            dispatch(outsourcingActions.setReloadApplications(false))
            getColumnsAdd()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        stateOutsourcing.reloadApplications,
        dispatch,
        refreshTableApplications,
        dataApi,
    ])

    const getColumnsAdd = () => {
        const columns: any = []
        const daillyTotals: {
            [key: string]: { countFact: number; countPlan: number }
        } = {}

        let day1 = dayjs(
            stateOutsourcing.period.startDate,
            DateFormat.toStringDDDot
        ).clone()
        let day2 = dayjs(
            stateOutsourcing.period.endDate,
            DateFormat.toStringDDDot
        ).clone()

        stateOutsourcing.applicationEmpoyees.forEach((application) => {
            if (!daillyTotals[application.date]) {
                daillyTotals[application.date] = { countFact: 0, countPlan: 0 }
            }
            if (application.employee.length > 0) {
                daillyTotals[application.date].countFact++
                daillyTotals[application.date].countPlan++
            } else {
                daillyTotals[application.date].countPlan++
            }
        })

        while (day1 <= day2) {
            const dateKey = day1.format('YYYY-MM-DD')
            const dayTotals = daillyTotals[dateKey] || {
                countFact: 0,
                countPlan: 0,
            }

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
                                title: `${dayTotals.countPlan}/${dayTotals.countFact}`,
                                dataIndex: day1.format('YYYY-MM-DD'),
                                align: 'center',
                                className:
                                    'outsourcing-datetd outsourcing-datetd_top outsorsing-table__cell',
                                render: (
                                    row: IOutsourcingApplications,
                                    record: IOutsourcingApplicationsTableRow
                                ) => {
                                    if (row) {
                                        return (
                                            <EmployeeEmploymentCell
                                                record={record}
                                                row={row}
                                                clickApplicationAddDay={
                                                    clickApplicationAddDay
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

        //@ts-ignore
        setColumnsAdd(columns)
    }

    const clickApplicationAddRow = (
        record: IOutsourcingApplicationsTableRow
    ) => {
        // временная заглушка
        // setAddRowRecord(record)
        // setVisibleAddRow(true)
    }

    const clickApplicationAddDay = (
        // record: IOutsourcingApplicationsTableRow,
        // data: IOutsourcingApplications
        data: IOutsourcingAddDayInfo
    ) => {
        // setAddDayRecord({ record: record, data: data })
        setAddDayRecord(data)
        setVisibleAddDay(true)
    }

    // захоркоженный поиск адреса магазина, работает с таким форматом "Самбери 01 (ул.Шкотова, 15А, г. Хабаровск)"
    const getAddressShop = useCallback(
        (shop: string) => {
            let addressName = ''
            const regex = /\(([^)]+)\)$/ // ищем последнюю группу в круглых скобках
            stateCommon.availableStores.forEach((store) => {
                if (store.value.trim().startsWith(shop.trim())) {
                    const match = store.value.match(regex)
                    if (match && match[1]) {
                        addressName = match[1].trim()
                    }
                }
            })
            return addressName
        },
        [dataApi?.data.shop, stateCommon]
    )
    return (
        <Spin
            spinning={
                // isLoading || stateOutsourcing.applicationEmpoyees.length === 0
                isLoading
            }
            delay={300}
        >
            <OutsourcingApplicationsComponent
                // tableContent={dataApi ? dataApi.data.tableContent : []}
                tableContent={tableContentFiltered}
                columnsAdd={columnsAdd}
                loading={loadingApplications}
                filterListDirection={dataApi ? dataApi.data.direction : []}
                filterListTypeWork={dataApi ? dataApi.data.typeWork : []}
                filterListShop={dataApi ? dataApi.data.shop : []}
                clickApplicationAddRow={clickApplicationAddRow}
                getAddressShop={getAddressShop}
            />
            <OutsourcingApplicationRowAddContainer
                visible={visibleAddRow}
                setVisible={setVisibleAddRow}
                addRowRecord={addRowRecord}
                refreshTableApplications={refreshTableApplications}
            />
            <OutsourcingApplicationDayAddContainer
                visible={visibleAddDay}
                setVisible={setVisibleAddDay}
                addDayRecord={addDayRecord}
                refreshTableApplications={refreshTableApplications}
            />
        </Spin>
    )
}
