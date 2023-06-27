import { Fragment, useCallback, useEffect, useState } from 'react'
import { IValue, ITableScheduleCondContainerProps } from 'types'
import { TableScheduleConditions } from 'components/services/scheduleDelivery/body/conditions'
import { getScrollPaginationTable } from 'modules/utils'
import { IRootState } from 'redux/reducers/state'
import { useSelector } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'
import Space from 'antd/lib/space'
import { Button, TablePaginationConfig, Tooltip } from 'antd'
import { COLOR_GREEN_BUTTON } from 'const/constants'
import { EditOutlined } from '@ant-design/icons'
import { ReactComponent as CanselIcon } from 'icons/cancel.svg'
import { scheduleDeliveryApi } from 'api/scheduleDelivery/api'
import {
    IScheduleTableConditionsContent,
    ITableScheduleConditionsFilters,
} from 'api/scheduleDelivery/types'
import { useAppDispatch } from 'redux/store'
import {
    FilterValue,
    SorterResult,
    TableCurrentDataSource,
} from 'antd/lib/table/interface'

export const TableScheduleConditionsContainer: React.FC<
    ITableScheduleCondContainerProps
> = (props) => {
    const dispatch = useAppDispatch()
    const [scroll, setScroll] = useState(0)
    const stateCommon = useSelector((state: IRootState) => state.common)
    const stateSchedule = useSelector((state: IRootState) => state.schedule)
    const user = useSelector((state: IRootState) => state.user)
    const defaultFilters = {
        format: null,
        region: null,
        city: null,
        store: null,
        waresGroup: null,
        producer: null,
        sending: null,
    } as ITableScheduleConditionsFilters

    const [tableConditionsFiltersValue, setTableConditionsFiltersValue] =
        useState(null as null | ITableScheduleConditionsFilters)
    const [collapsed, setCollapsed] = useState(true)
    const [loading, setLoading] = useState(false)
    const [dataSource, setDataSource] = useState(
        [] as IScheduleTableConditionsContent[]
    )

    const columnsAdd = [
        {
            title: '',
            dataIndex: 'key',
            align: 'center',
            fixed: 'right',
            // width: 90,
            render: (text: string, record: IScheduleTableConditionsContent) => {
                return (
                    <Fragment>
                        <Space>
                            {!record.isTemporarySchedule ? (
                                <Tooltip
                                    title="Редактировать условия поставки"
                                    key={'edit'}
                                >
                                    <Button
                                        className="button-action"
                                        icon={<EditOutlined rev={undefined} />}
                                        style={{
                                            backgroundColor: COLOR_GREEN_BUTTON,
                                            color: 'white',
                                        }}
                                        // ghost={true}
                                        shape="circle"
                                        onClick={() => {
                                            props.editScheduleDelivery(record)
                                        }}
                                    />
                                </Tooltip>
                            ) : (
                                ''
                            )}
                            <Tooltip
                                title="Отключить график поставки"
                                key={'cancel'}
                            >
                                <Button
                                    className="button-action"
                                    icon={<CanselIcon />}
                                    style={{
                                        backgroundColor: '#828282',
                                        color: 'white',
                                    }}
                                    // ghost={true}
                                    shape="circle"
                                    onClick={() => {
                                        props.cancelScheduleDelivery(record)
                                    }}
                                />
                            </Tooltip>
                        </Space>
                    </Fragment>
                )
            },
        },
    ]

    const {
        data: tableConditionsContent,
        refetch: refreshTableScheduleConditions,
        isFetching: loadingConditions,
    } = scheduleDeliveryApi.endpoints.getSheduleCondition.useQuery({
        login: user.login,
        supplierCode: user.currentSupplier.id,
        stores:
            stateCommon.checkStores.length !==
            stateCommon.availableStores.length
                ? stateCommon.checkStores
                      .map((param: IValue) => param.id)
                      .join(',')
                : 'None',
        temporaryOrRegular: stateSchedule.temporaryOrRegularSchedule,
    })

    useEffect(() => {
        setTableConditionsFiltersValue(null)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user.currentSupplier.id])

    useEffect(() => {
        if (stateSchedule.reloadConditions) {
            refreshTableScheduleConditions()
            dispatch(scheduleDeliveryActions.setReloadConditions(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateSchedule.reloadConditions])

    useEffect(() => {
        if (tableConditionsContent?.data) {
            setDataSource(tableConditionsContent?.data)
        } else {
            setDataSource([])
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tableConditionsContent])

    const filterRow = (
        key: 'arrFormats' | 'arrRegions' | 'arrCities',
        filters: string[] | null | undefined,
        row: IScheduleTableConditionsContent
    ) => {
        let filter = false
        filters?.some((f) => {
            if (row[key].includes(f)) {
                filter = true
                return filter
            }
        })
        return filter
    }

    useEffect(() => {
        //при фильтрации скрываемых столбцов, нужно фильтровать вручную, чтобы при сворачивании фильтры работали
        setLoading(true)
        if (
            (tableConditionsFiltersValue?.city ||
                tableConditionsFiltersValue?.region ||
                tableConditionsFiltersValue?.format) &&
            tableConditionsContent?.data
        ) {
            setDataSource(
                tableConditionsContent?.data.filter((i) => {
                    const filterCities = tableConditionsFiltersValue?.city
                        ? filterRow(
                              'arrCities',
                              tableConditionsFiltersValue?.city,
                              i
                          )
                        : true
                    const filterRegions = tableConditionsFiltersValue?.region
                        ? filterRow(
                              'arrRegions',
                              tableConditionsFiltersValue?.region,
                              i
                          )
                        : true
                    const filterFormats = tableConditionsFiltersValue?.format
                        ? filterRow(
                              'arrFormats',
                              tableConditionsFiltersValue?.format,
                              i
                          )
                        : true
                    return filterCities && filterRegions && filterFormats
                })
            )
        } else if (tableConditionsContent?.data) {
            setDataSource(tableConditionsContent?.data)
        } else {
            setDataSource([])
        }
        setLoading(false)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        tableConditionsFiltersValue?.city,
        tableConditionsFiltersValue?.region,
        tableConditionsFiltersValue?.format,
    ])

    useEffect(() => {
        const scroll = getScrollPaginationTable(
            'conditions-div',
            'schedule-conditions-table'
        ).scroll
        if (scroll) {
            setScroll(scroll)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dataSource])

    const onTableChange = (
        pagination: TablePaginationConfig,
        filters: Record<string, FilterValue | null>,
        sorter:
            | SorterResult<IScheduleTableConditionsContent>
            | SorterResult<IScheduleTableConditionsContent>[],
        extra: TableCurrentDataSource<IScheduleTableConditionsContent>
    ) => {
        if (extra.action === 'filter') {
            setTableConditionsFiltersValue({
                //@ts-ignore
                format: filters.arrFormats,
                //@ts-ignore
                region: filters.arrRegions,
                //@ts-ignore
                city: filters.arrCities,
                //@ts-ignore
                store: filters.arrStores,
                //@ts-ignore
                waresGroup: filters.waresGroups,
                //@ts-ignore
                producer: filters.producers,
                //@ts-ignore
                sending: filters.sendingValue,
            })
        }
    }

    const collapsedClick = useCallback(() => {
        setCollapsed(!collapsed)
    }, [collapsed])

    return (
        <TableScheduleConditions
            id={'schedule-conditions-table'}
            tableContent={dataSource}
            loading={loadingConditions || loading}
            scroll={scroll}
            tableConditionsFilters={
                tableConditionsContent
                    ? tableConditionsContent.filter
                    : defaultFilters
            }
            tableConditionsFiltersValue={tableConditionsFiltersValue}
            onTableChange={onTableChange}
            columnsAdd={columnsAdd}
            isPreview={false}
            collapsedClick={collapsedClick}
            collapsed={collapsed}
        />
    )
}
