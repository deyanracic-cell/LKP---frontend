import { Fragment, useEffect, useState } from "react"
import { Col, Popover, Radio, Row, Space } from "antd"
import { TableScheduleForm } from "components/services/scheduleDelivery/body/common"
import {
    DateFormat,
    IValue,
    mapPeriodsSchedule,
    PeriodsSchedule,
    // ITableScheduleFormContainerProps,
} from "types"
import dayjs from "dayjs"
import { useSelector } from "react-redux"
import { scheduleDeliveryActions } from "redux/actions"
import { getWeekDay } from "modules/weeksday"
import { IRootState } from "redux/reducers/state"
import { scheduleDeliveryApi } from "api/scheduleDelivery/api"
import {
    IScheduleDeliveryPropsData,
    IScheduleDeliveryComm,
} from "api/scheduleDelivery/types"
import { useAppDispatch } from "redux/store"

export const TableScheduleFormContainer: React.FC = () => {
    const dispatch = useAppDispatch()
    const [selectedTags, setSelectedTags] = useState(PeriodsSchedule.week)
    const [columnsAdd, setColumnsAdd] = useState([])
    const stateCommon = useSelector((state: IRootState) => state.common)
    const stateSchedule = useSelector((state: IRootState) => state.schedule)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )

    const {
        data: tableContent,
        refetch: refreshTableScheduleCommon,
        isFetching: loadingComm,
    } = scheduleDeliveryApi.endpoints.getSheduleCommon.useQuery({
        supplierCode: currentSupplier.id,
        dateFrom: dayjs(
            stateSchedule.period.startDate,
            DateFormat.toStringDD
        ).format("DD.MM.YYYY"),
        dateTo: dayjs(
            stateSchedule.period.endDate,
            DateFormat.toStringDD
        ).format("DD.MM.YYYY"),
        stores:
            stateCommon.checkStores.length !==
            stateCommon.availableStores.length
                ? stateCommon.checkStores.map((param) => param.id).join(",")
                : "None",
    })

    useEffect(() => {
        getColumnsAdd()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tableContent])

    useEffect(() => {
        if (stateSchedule.reloadCommon) {
            refreshTableScheduleCommon()
            dispatch(scheduleDeliveryActions.setReloadCommon(false))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateSchedule.reloadCommon])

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
            <div style={{ maxHeight: 500, overflowY: "auto" }}>
                {arr.map(function (
                    el: IScheduleDeliveryPropsData,
                    index: number
                ) {
                    const dayjsDate =
                        el.dateOrder !== ""
                            ? dayjs(
                                  el.dateOrder,
                                  DateFormat.toStringYYY
                              ).format("DD.MM")
                            : ""
                    const time =
                        el.timeOrder === "" ? (
                            <span></span>
                        ) : (
                            <span>
                                до{" "}
                                {dayjs(el.timeOrder, "HH:mm:ss").format(
                                    "HH:mm"
                                )}
                            </span>
                        )

                    return (
                        <Fragment key={index}>
                            <Space size={2} direction="vertical">
                                <b>
                                    Заказ {dayjsDate} {time}{" "}
                                </b>
                                <>
                                    <u>Способ отправки:</u> {el.sending.value}
                                </>
                                <u>&deg;Т режимы: </u>
                                <Space size={1} direction="vertical">
                                    {el.tempMode.length > 0
                                        ? el.tempMode.map(
                                              (tm: IValue) => tm.value
                                          )
                                        : "Общие"}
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
                                        : "Все"}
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
        let day1 = dayjs(
            stateSchedule.period.startDate,
            DateFormat.toStringDD
        ).clone()
        let day2 = dayjs(
            stateSchedule.period.endDate,
            DateFormat.toStringDD
        ).clone()

        const options: any = []
        mapPeriodsSchedule().forEach((value, key) => {
            options.push({ label: key.toUpperCase(), value: key })
        })
        while (day1 <= day2) {
            columns.push({
                title: day1.format("DD.MM"),
                className: "head-dt",
                align: "center",
                children: [
                    {
                        title: getWeekDay(day1.isoWeekday())?.toUpperCase(),
                        dataIndex: day1.format(DateFormat.toStringYYY),
                        align: "center",
                        className: "schedule-datetd",
                        width: 80,
                        render: (row: IScheduleDeliveryComm) => {
                            if (row) {
                                if (
                                    row.scheduleData.length &&
                                    row.temporaryScheduleData.length
                                ) {
                                    return (
                                        <Row style={{ height: "100%" }}>
                                            <Popover
                                                content={getPopover(
                                                    row.scheduleData
                                                )}
                                                title={"Условия поставки"}
                                            >
                                                <Col
                                                    span={12}
                                                    className="half-td regular"
                                                ></Col>
                                            </Popover>
                                            <Popover
                                                content={getPopover(
                                                    row.temporaryScheduleData
                                                )}
                                                title={
                                                    "Условия поставки (временные)"
                                                }
                                            >
                                                <Col
                                                    span={12}
                                                    className="half-td temporary"
                                                ></Col>
                                            </Popover>
                                        </Row>
                                    )
                                } else if (row.scheduleData.length) {
                                    return (
                                        <Popover
                                            content={getPopover(
                                                row.scheduleData
                                            )}
                                            title={"Условия поставки"}
                                        >
                                            <div className="schedule-td regular"></div>
                                        </Popover>
                                    )
                                } else if (row.temporaryScheduleData.length) {
                                    return (
                                        <Popover
                                            content={getPopover(
                                                row.temporaryScheduleData
                                            )}
                                            title={
                                                "Условия поставки (временные)"
                                            }
                                        >
                                            <div className="schedule-td temporary"></div>
                                        </Popover>
                                    )
                                }
                            }
                        },
                    },
                ],
                // responsive: ['xs'],
            })
            day1 = day1.add(1, "day")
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
                className: "head-dt",
                align: "center",
                children: columns,
            },
        ]
        //@ts-ignore
        setColumnsAdd(header)
    }

    return (
        <TableScheduleForm
            tableContent={tableContent ? tableContent.data : []}
            columnsAdd={columnsAdd}
            loading={loadingComm}
        />
    )
}
