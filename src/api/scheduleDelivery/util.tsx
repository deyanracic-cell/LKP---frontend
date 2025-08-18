/* eslint-disable */

import { Space, Tag } from "antd"
import dayjs from "dayjs"
import { IAvailableStores, IScheduleDeliveryDays, IValue } from "types"
import {
    IApplicationInfoResponse,
    IApplicationsResponse,
    IScheduleApplicationInfoApi,
    IScheduleTableApplicationContentApi,
    IScheduleTableConditionsContent,
    IScheduleTableConditionsContentApi,
    ITableScheduleConditionsFilters,
} from "./types"

const getUniqueFormatCities = (storeList: IAvailableStores[]) => {
    const arrStores: string[] = []
    const arrCities: string[] = []
    const arrObjCities: IValue[] = []
    const arrFormats: string[] = []
    const arrObjFormats: IValue[] = []
    storeList.forEach((d: IAvailableStores) => {
        arrStores.push(d.value)
        if (!arrCities.includes(d.city.value)) {
            arrCities.push(d.city.value)
            arrObjCities.push(d.city)
        }
        if (!arrFormats.includes(d.format.value)) {
            arrFormats.push(d.format.value)
            arrObjFormats.push(d.format)
        }
    })
    return {
        arrFormats: arrFormats,
        arrObjFormats: arrObjFormats,
        arrCities: arrCities,
        arrObjCities: arrObjCities,
        arrStores: arrStores,
    }
}

const differentData = (
    newData: any,
    oldData: any,
    isApplicationAddDelete: boolean
) => {
    let tag
    if (isApplicationAddDelete) {
        tag = (
            <Space direction="vertical">
                {Array.isArray(newData) ? (
                    newData.map((params: string) => {
                        return <Tag color="red">{params}</Tag>
                    })
                ) : (
                    <Tag color="red">{newData}</Tag>
                )}
            </Space>
        )
    } else if (Array.isArray(newData)) {
        tag = (
            <Space direction="vertical">
                {newData.map((params) => {
                    return params ? (
                        oldData.includes(params) ? (
                            params
                        ) : (
                            <Tag color="green">{params}</Tag>
                        )
                    ) : (
                        ""
                    )
                })}
                {oldData.map((params: string) => {
                    return params && !newData.includes(params) ? (
                        <Tag color="red">{params}</Tag>
                    ) : (
                        ""
                    )
                })}
            </Space>
        )
    } else {
        tag = (
            <>
                {newData !== oldData ? (
                    <Tag color={newData ? "green" : "red"}>
                        {newData ? newData : oldData}
                    </Tag>
                ) : (
                    newData
                )}
            </>
        )
    }
    return tag
}

const differentDeliveryDaysData = (
    newData: IScheduleDeliveryDays[],
    oldData: IScheduleDeliveryDays[],
    isApplicationAddDelete: boolean
) => {
    let t = isApplicationAddDelete ? (
        <Space direction="vertical">
            {newData?.map((params: IScheduleDeliveryDays) => {
                return (
                    <Space size={1}>
                        <Tag color="red">
                            {params.day} - {params.orderDays}
                        </Tag>
                    </Space>
                )
            })}
        </Space>
    ) : (
        <Space direction="vertical">
            {newData?.map((params: IScheduleDeliveryDays) => {
                const old = oldData?.find((i) => i.day === params.day)
                return old ? (
                    <Space size={1}>
                        {params.day} -{" "}
                        {old.orderDays !== params.orderDays ? (
                            <Tag color="green">{params.orderDays}</Tag>
                        ) : (
                            params.orderDays
                        )}
                    </Space>
                ) : (
                    <Space size={1}>
                        <Tag color="green">{params.day}</Tag>-
                        <Tag color="green">{params.orderDays}</Tag>
                    </Space>
                )
            })}
            {oldData?.map((params: IScheduleDeliveryDays) => {
                const v = newData?.find((i) => i.day === params.day)
                return !v ? (
                    <Space size={1}>
                        <Tag color="red">
                            {params.day} - {params.orderDays}
                        </Tag>
                    </Space>
                ) : (
                    ""
                )
            })}
        </Space>
    )
    return t
}

export const getContentInfoModal = (data: IScheduleApplicationInfoApi) => {
    const tableContent: IApplicationInfoResponse[] = []
    const newFormatCities = getUniqueFormatCities(data.newData.storeList)
    let oldFormatCities
    let oldDataNotEmpty = false
    const newTimeOrder =
        data.newData.timeOrder !== ""
            ? dayjs(data.newData.timeOrder, "HH:mm:ss").format("HH:mm")
            : ""
    const oldTimeOrder =
        data.oldData.timeOrder !== ""
            ? dayjs(data.oldData.timeOrder, "HH:mm:ss").format("HH:mm")
            : ""
    if (Object.keys(data.oldData).length) {
        oldDataNotEmpty = true
        oldFormatCities = getUniqueFormatCities(data.oldData.storeList)
        tableContent.push({
            key: 0,
            name: "текущие данные",
            stores: (
                <Space direction="vertical">
                    {oldFormatCities.arrStores.map((params) => params)}
                </Space>
            ),
            formats: (
                <Space direction="vertical">
                    {oldFormatCities.arrFormats.map((params) => params)}
                </Space>
            ),
            cities: (
                <Space direction="vertical">
                    {oldFormatCities.arrCities.map((params) => params)}
                </Space>
            ),
            waresGroups: (
                <Space direction="vertical">
                    {data.oldData.waresGroups.map((params) => params.value)}
                </Space>
            ),
            producers: (
                <Space direction="vertical">
                    {data.oldData.producers.map((params) => params.value)}
                </Space>
            ),
            periodicity: <>{data.oldData.periodicity.name}</>,
            weekendsOrder: (
                <Space direction="vertical">
                    {data.oldData.weekendsOrder.split(", ").map((i) => i)}
                </Space>
            ),
            timeOrder: <>{oldTimeOrder}</>,
            sending: <>{data.oldData.sending.value}</>,
            tempMode: (
                <Space direction="vertical">
                    {data.oldData.tempMode.map((params) => params.value)}
                </Space>
            ),
            productOrderDays: (
                <Space direction="vertical">
                    {data.oldData.productOrderDays.map(
                        (i: IScheduleDeliveryDays) => (
                            <span key={i.day}>
                                {i.day} - {i.orderDays}
                            </span>
                        )
                    )}
                </Space>
            ),
            deliveryDays: (
                <Space direction="vertical">
                    {data.oldData.deliveryDays.map(
                        (i: IScheduleDeliveryDays) => (
                            <span key={i.day}>
                                {i.day} - {i.orderDays}
                            </span>
                        )
                    )}
                </Space>
            ),
        })
    }
    tableContent.push({
        key: 1,
        name: "новые данные",
        stores: differentData(
            newFormatCities.arrStores,
            oldFormatCities && oldFormatCities.arrStores
                ? oldFormatCities.arrStores
                : [],
            data.isApplicationAddDelete
        ),
        formats: differentData(
            newFormatCities.arrFormats,
            oldFormatCities && oldFormatCities.arrFormats
                ? oldFormatCities.arrFormats
                : [],
            data.isApplicationAddDelete
        ),
        cities: differentData(
            newFormatCities.arrCities,
            oldFormatCities && oldFormatCities.arrCities
                ? oldFormatCities.arrCities
                : [],
            data.isApplicationAddDelete
        ),
        waresGroups: differentData(
            data.newData.waresGroups.map((params) => params.value),
            oldDataNotEmpty
                ? data.oldData.waresGroups.map((params) => params.value)
                : [],
            data.isApplicationAddDelete
        ),
        producers: differentData(
            data.newData.producers.map((params) => params.value),
            oldDataNotEmpty
                ? data.oldData.producers.map((params) => params.value)
                : [],
            data.isApplicationAddDelete
        ),
        periodicity: differentData(
            data.newData.periodicity.name,
            oldDataNotEmpty ? data.oldData.periodicity.name : "",
            data.isApplicationAddDelete
        ),
        weekendsOrder: differentData(
            data.newData.weekendsOrder
                ? data.newData.weekendsOrder.split(", ")
                : [],
            oldDataNotEmpty ? data.oldData.weekendsOrder.split(", ") : [],
            data.isApplicationAddDelete
        ),
        timeOrder: differentData(
            newTimeOrder,
            oldDataNotEmpty ? oldTimeOrder : "",
            data.isApplicationAddDelete
        ),
        sending: differentData(
            data.newData.sending.value,
            oldDataNotEmpty ? data.oldData.sending.value : "",
            data.isApplicationAddDelete
        ),
        tempMode: differentData(
            data.newData.tempMode.map((params) => params.value),
            oldDataNotEmpty
                ? data.oldData.tempMode.map((params) => params.value)
                : [],
            data.isApplicationAddDelete
        ),
        productOrderDays: differentDeliveryDaysData(
            data.newData.productOrderDays,
            oldDataNotEmpty && data.oldData.productOrderDays.length > 0
                ? data.oldData.productOrderDays
                : [],
            data.isApplicationAddDelete
        ),
        deliveryDays: differentDeliveryDaysData(
            data.newData.deliveryDays,
            oldDataNotEmpty && data.oldData.deliveryDays.length > 0
                ? data.oldData.deliveryDays
                : [],
            data.isApplicationAddDelete
        ),
    })

    return tableContent
}

const statusClass = (code: string) => {
    switch (code) {
        case "creation":
            return "creation"
        case "isUnderAccept":
            return "isUnderAccept"
        case "accepted":
            return "accepted"
        case "rejected":
            return "rejected"
        default:
            return ""
    }
}
export const getTableApplicationsContent = (
    data: IScheduleTableApplicationContentApi[]
) => {
    const tableContent: IApplicationsResponse[] = []
    data.forEach((element: IScheduleTableApplicationContentApi) => {
        const obj: IApplicationsResponse = {
            key: element.id,
            number: element.number,
            date: dayjs(element.date, "YYYY-MM-DDTHH:mm:ss").format("DD.MM.YY"),
            status: {
                value: element.status.value,
                class: statusClass(element.status.id),
                editable: element.status.editable,
            },
            author: element.author.value,
            comment: element.comment,
            statusClass: statusClass(element.status.id),
            sdApplicationId: element.id,
            needApprovalSupplier: element.needApprovalSupplier,
            commentStatus: element.commentStatus,
            authorIsSupplier: element.authorIsSupplier,
            isTemporarySchedule: element.isTemporarySchedule,
            // orderDays: element.orderDays,
        }
        tableContent.push(obj)
    })
    return tableContent
}
export const getConditionsTable = (
    data: IScheduleTableConditionsContentApi[]
) => {
    const tableContent: IScheduleTableConditionsContent[] = []
    const filterFormat: string[] = []
    const filterRegion: string[] = []
    const filterCity: string[] = []
    const filterStore: string[] = []
    const filterWaresGroup: string[] = []
    const filterProducer: string[] = []
    const filterSending: string[] = []

    data.forEach((element: IScheduleTableConditionsContentApi, index) => {
        const arrStores: string[] = []
        const arrCities: string[] = []
        const arrObjCities: IValue[] = []
        const arrRegions: string[] = []
        const arrObjRegions: IValue[] = []
        const arrFormats: string[] = []
        const arrObjFormats: IValue[] = []
        const arrProducers: string[] = []
        const arrWaresgroups: string[] = []
        element.storeList.forEach((d: IAvailableStores) => {
            arrStores.push(d.value)
            if (!arrCities.includes(d.city.value)) {
                arrCities.push(d.city.value)
                arrObjCities.push(d.city)
            }
            if (!arrFormats.includes(d.format.value)) {
                arrFormats.push(d.format.value)
                arrObjFormats.push(d.format)
            }
            if (d.region && !arrRegions.includes(d.region.value)) {
                arrRegions.push(d.region.value)
                arrObjRegions.push(d.region)
            }
            //ЗАПОЛНЯЕМ ФИЛЬТРЫ
            if (!filterFormat.includes(d.format.value)) {
                filterFormat.push(d.format.value)
            }
            if (d.region && !filterRegion.includes(d.region.value)) {
                filterRegion.push(d.region.value)
            }
            if (!filterCity.includes(d.city.value)) {
                filterCity.push(d.city.value)
            }
            if (!filterStore.includes(d.value)) {
                filterStore.push(d.value)
            }
        })
        element.producers.forEach((e: IValue) => {
            if (!filterProducer.includes(e.value)) {
                filterProducer.push(e.value)
            }
            arrProducers.push(e.value)
        })
        element.waresGroups.forEach((e: IValue) => {
            if (!filterWaresGroup.includes(e.value)) {
                filterWaresGroup.push(e.value)
            }
            arrWaresgroups.push(e.value)
        })
        if (!filterSending.includes(element.sending.value)) {
            filterSending.push(element.sending.value)
        }

        tableContent.push({
            key: index,
            arrStores: arrStores,
            arrCities: arrCities,
            arrFormats: arrFormats,
            arrRegions: arrRegions,
            waresGroups: element.waresGroups,
            valueWaresGroups: arrWaresgroups,
            producers: element.producers,
            valueProducers: arrProducers,
            periodicity: element.periodicity,
            periodicityString: element.periodicity.name,
            weekendsOrder: element.weekendsOrder,
            timeOrder:
                element.timeOrder !== ""
                    ? dayjs(element.timeOrder, "HH:mm:ss").format("HH:mm")
                    : "",
            sending: element.sending,
            sendingValue: element.sending.value,
            tempMode: element.tempMode,
            arrObjCities: arrObjCities,
            arrObjFormats: arrObjFormats,
            storeList: element.storeList,
            deliveryDays: element.deliveryDays ? element.deliveryDays : [],
            productOrderDays: element.productOrderDays
                ? element.productOrderDays
                : [],
            dateFromTo:
                element.dateFrom && element.dateTo
                    ? "с " + element.dateFrom + " по " + element.dateTo
                    : element.dateFrom
                      ? "с " + element.dateFrom
                      : element.dateTo
                        ? "по " + element.dateTo
                        : "",
            rowClass: element.dateFrom !== "" ? "newCondition" : "",
            isTemporarySchedule: element.isTemporarySchedule,
            dateFrom: element.dateFrom,
            dateTo: element.dateTo,
        })
    })
    return {
        data: tableContent,
        filter: {
            format: filterFormat.sort(),
            region: filterRegion.sort(),
            city: filterCity.sort(),
            store: filterStore.sort(),
            waresGroup: filterWaresGroup.sort(),
            producer: filterProducer.sort(),
            sending: filterSending.sort(),
        } as ITableScheduleConditionsFilters,
    }
}
