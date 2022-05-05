import { Fragment, useEffect, useState } from 'react'
import { Popover, Radio, Space } from 'antd'
import { TableScheduleForm } from 'components/services/scheduleDelivery/body/common'
import {
    IScheduleDeliveryComm,
    IScheduleDeliveryPropsData,
    IValue,
    mapPeriodsSchedule,
    PeriodsSchedule,
    IScheduleTableContentApi,
    ITableScheduleFormContainerProps,
} from 'types'
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'
import { scheduleDeliveryActions } from 'redux/actions'
import { SCHEDULE_DELIVERY_TABLE } from 'modules/endpoints'
import { useFetch } from 'hooks'
import { checkFetchResponse, openNotification } from 'modules/common'
import { getWeekDay } from 'modules/weeksday'
import { IRootState } from 'redux/reducers/state'

export const TableScheduleFormContainer: React.FC<
    ITableScheduleFormContainerProps
> = (props) => {
    const dispatch = useDispatch()
    const [selectedTags, setSelectedTags] = useState(PeriodsSchedule.week)
    const [columnsAdd, setColumnsAdd] = useState([])
    const [tableContent, setTableContent] = useState([])
    const [loadingComm, setLoadingComm] = useState(false)

    const stateCommon = useSelector((state: IRootState) => state.common)

    const {
        response: scheduleCommResponse,
        performFetch: scheduleCommPerformFetch,
    } = useFetch(SCHEDULE_DELIVERY_TABLE)

    useEffect(() => {
        refreshTableScheduleCommon()
    }, [props.user.currentSupplier.id, props.period, stateCommon.checkStores])

    useEffect(() => {
        if(props.stateSchedule.reloadCommon){
            refreshTableScheduleCommon()
            dispatch(scheduleDeliveryActions.setReloadCommon(false))
        }
    }, [props.stateSchedule.reloadCommon])

    const refreshTableScheduleCommon = () => {
        if (
            props.user.currentSupplier.id !== '' &&
            stateCommon.checkStores.length > 0 &&
            props.period.startDate.moment &&
            props.period.endDate.moment
        ) {
            setLoadingComm(true)
            scheduleCommPerformFetch({
                parameters: {
                    supplierCode: props.user.currentSupplier.id,
                    dateFrom:
                        props.period.startDate.moment.format('DD.MM.YYYY'),
                    dateTo: props.period.endDate.moment.format('DD.MM.YYYY'),
                    stores:
                        stateCommon.checkStores.length !==
                        stateCommon.availableStores.length
                            ? stateCommon.checkStores
                                  .map((param) => param.id)
                                  .join(',')
                            : 'None',
                },
            })
        }
    }

    const getTableContent = (data: IScheduleTableContentApi[]) => {
        const tableContent: any[] = []
        data.forEach((element: IScheduleTableContentApi) => {
            //@ts-ignore
            let obj = {
                key: element.id,
                store: element.value,
            }
            element.scheduleDelivery.forEach((d: IScheduleDeliveryComm) => {
                //@ts-ignore
                obj[d.date] = d
            })
            tableContent.push(obj)
        })
        return tableContent
    }

    useEffect(() => {
        const checkResult = checkFetchResponse(scheduleCommResponse)
        if (checkResult.loading) return
        if (checkResult.error) {
            setLoadingComm(false)
            openNotification('error', 'Ошибка', checkResult.message)
            return
        }
        if (checkResult.data === undefined) return
        //@ts-ignore
        setTableContent(getTableContent(checkResult.data))
        getColumnsAdd()
        setLoadingComm(false)
    }, [scheduleCommResponse])

    const handleChangeTagsPeriod = (e: any) => {
        //@ts-ignore
        setSelectedTags(e.target.value)
        dispatch(
            scheduleDeliveryActions.setPeriod(
                mapPeriodsSchedule().get(e.target.value)
            )
        )
    }

    const getPopover = (arr: IScheduleDeliveryPropsData[]) => {
        return (
            <div style={{ maxHeight: 500, overflowY: 'auto' }}>
                {arr.map(function (
                    el: IScheduleDeliveryPropsData,
                    index: number
                ) {
                    const momentDate =
                        el.dateOrder !== ''
                            ? moment(el.dateOrder, 'YYYY-MM-DD').format('DD.MM')
                            : ''
                    const time =
                        el.timeOrder === '' ? (
                            <span></span>
                        ) : (
                            <span>
                                до{' '}
                                {moment(el.timeOrder, 'HH:mm:ss').format(
                                    'HH:mm'
                                )}
                            </span>
                        )

                    return (
                        <Fragment key={index}>
                            <Space size={2} direction="vertical">
                                <b>
                                    Заказ {momentDate} {time}{' '}
                                </b>
                                <Fragment>
                                    <u>Способ отправки:</u> {el.sending.value}
                                </Fragment>
                                <u>&deg;Т режимы: </u>
                                <Space size={1} direction="vertical">
                                    {el.tempMode.length > 0
                                        ? el.tempMode.map(
                                              (tm: IValue) => tm.value
                                          )
                                        : 'Общие'}
                                </Space>
                                <u>Товарные группы: </u>
                                <Space size={1} direction="vertical">
                                    {el.waresGroups.map(
                                        (wg: IValue) => wg.value
                                    )}
                                </Space>
                                <u>Производители: </u>
                                <Space size={1} direction="vertical">
                                    {el.producers.length > 0
                                        ? el.producers.map(
                                              (pr: IValue) => pr.value
                                          )
                                        : 'Все'}
                                </Space>
                            </Space>
                        </Fragment>
                    )
                })}
            </div>
        )
    }

    const getColumnsAdd = () => {
        const columns: any = []
        let day1 = props.period.startDate.moment.clone()
        let day2 = props.period.endDate.moment.clone()

        const options: any = []
        mapPeriodsSchedule().forEach((value, key) => {
            options.push({ label: key.toUpperCase(), value: key })
        })
        while (day1 <= day2) {
            columns.push({
                title: day1.format('DD.MM'),
                className: 'head-dt',
                align: 'center',
                children: [
                    {
                        title: getWeekDay(day1.isoWeekday())?.toUpperCase(),
                        dataIndex: day1.format('YYYY-MM-DD'),
                        key: day1.format('YYYY-MM-DD'),
                        align: 'center',
                        className: 'schedule-datetd',
                        width: 50,
                        render: (row: IScheduleDeliveryComm) => {
                            if (row) {
                                return (
                                    <Popover
                                        content={getPopover(row.propsData)}
                                        title="Условия поставки"
                                    >
                                        <div className="schedule-td"></div>
                                    </Popover>
                                )
                            }
                        },
                    },
                ],
                // responsive: ['xs'],
            })
            day1.add(1, 'day')
        }
        const header = [
            {
                title: (
                    <Radio.Group
                        className="ant-page-header-heading-title"
                        options={options}
                        onChange={handleChangeTagsPeriod}
                        value={selectedTags}
                        optionType="button"
                    />
                ),
                className: 'head-dt',
                align: 'center',
                children: columns,
            },
        ]
        //@ts-ignore
        setColumnsAdd(header)
    }

    return (
        <TableScheduleForm
            tableContent={tableContent}
            columnsAdd={columnsAdd}
            loading={loadingComm}
        />
    )
}
