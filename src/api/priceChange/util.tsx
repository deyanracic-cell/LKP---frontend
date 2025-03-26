/* eslint-disable */

import { actionStatus, IWaresLists, StatusApplication } from "types/priceChange"
import {
    IApplicationsApi,
    IApplicationsColumn,
    IApplications,
    IWaresGroupsApi,
    IWaresGroupsResponse,
    IWaresListsApi,
    IRegionPriceWaresApi,
    IApprovalApi,
    IApplicationsResponse,
} from "./types"
import dayjs from "dayjs"
import { DateFormat, IValue } from "types"
import { priceChangeApi } from "./api"
import _ from "lodash"

export const getTableContent = (data: IApplicationsApi[]) => {
    //собираем в древоводиный массив
    const tableContent: IApplications[] = data.reduce(
        (a: IApplications[], c: IApplicationsApi) => {
            let children: IApplicationsColumn = {
                key: c.id,
                name: c.name,
                number: c.number,
                date: dayjs(c.date, "YYYY-MM-DDTHH:mm:ss").format(
                    DateFormat.toStringDDDot
                ),
                applicationId: c.id,
                focus: c.focus,
                error: c.error,
            }
            const index = a.findIndex(
                (i: IApplications) => i.key === c.status.id
            )
            if (index > -1) {
                a[index].children.push(children)
            } else {
                let parent: IApplications = {
                    key: c.status.id,
                    name: c.status.value,
                    number: "",
                    date: "",
                    children: [children],
                    applicationId: "",
                    focus: false,
                    sortStatus: actionStatus.get(
                        c.status.id as StatusApplication
                    )?.orderNum,
                }
                a.push(parent)
            }
            return a
        },
        []
    )
    return tableContent
}
export const getWaresGroupsTable = (data: IWaresGroupsApi[]) => {
    const tableContent: IWaresGroupsResponse[] = []
    data.forEach((element: IWaresGroupsApi, index) => {
        tableContent.push({
            key: element.id,
            id: element.id,
            date: dayjs(element.date, "YYYY-MM-DDTHH:mm:ss").format(
                DateFormat.toStringDDDot
            ),
            name: element.name,
            active: element.active,
        } as IWaresGroupsResponse)
    })
    return tableContent
}

export const getTableWaresListContent = (data: IWaresListsApi[]) => {
    const tableContent: IWaresLists[] = []
    const regionId: string[] = []
    const positions: string[] = []
    const regions: IValue[] = []
    const changedWaresId: string[] = []
    const changedWaresPrice: { id: string; regId: string; price: number }[] = []

    data.forEach((i: IWaresListsApi) => {
        i.regionsPrice.forEach((r: IRegionPriceWaresApi) => {
            if (!regionId.includes(r.id)) {
                regionId.push(r.id)
                regions.push({ id: r.id, value: r.value })
            }
            if (r.approval) {
                r.approval?.forEach((a: IApprovalApi) => {
                    if (!positions.includes(a.position)) {
                        positions.push(a.position)
                    }
                })
            }
            if (i.changed && r.newPrice) {
                changedWaresPrice.push({
                    id: i.id,
                    regId: r.id,
                    price: r.newPrice,
                })
            }
        })
        tableContent.push({
            id: i.id,
            activity: i.activity,
            name: i.name,
            code: i.code,
            producer: i.producer,
            regionsPrice: i.regionsPrice,
            warning: i.warning,
            warningDescription: i.warningDescription,
        })
        if (i.changed) {
            changedWaresId.push(i.id)
        }
    })
    return {
        tableContent: tableContent,
        regions: regions,
        changedWaresId: changedWaresId,
        changedWaresPrice: changedWaresPrice,
        approvalPositions: positions,
    }
}

export const updateApplicationTableData = (
    supplierId: string,
    data: IApplicationsResponse,
    dispatch: any
    // priceChangeAppId? : string
) => {
    // const { data } = priceChangeApi.endpoints.getApplications.useQuery({
    //   supplierId: supplierId,
    //   applicationId: applicationId,
    // });
    dispatch(
        priceChangeApi.util.updateQueryData(
            "getApplicationsPriceChange",
            { supplierId: supplierId },
            (draft) => {
                if (data?.dataApi[0]) {
                    const contentApi = { ...data?.dataApi[0] }
                    contentApi.focus = true
                    const index = draft.dataApi.findIndex(
                        (s) => s.id === contentApi.id
                    )
                    if (index > -1) {
                        draft.dataApi[index] = contentApi
                    } else {
                        draft.dataApi.push(contentApi)
                    }
                }
                if (data?.tableContent[0]) {
                    let content = _.cloneDeep(data?.tableContent[0])
                    const indexParentStatus = draft.tableContent.findIndex(
                        (s) => s.key === content.key
                    )
                    if (indexParentStatus > -1) {
                        const indexTableContent = draft.tableContent[
                            indexParentStatus
                        ].children.findIndex(
                            (s) =>
                                s.applicationId ===
                                content.children[0].applicationId
                        )
                        content.children[0].focus = true
                        // const tr = Object.assign(content.children[0], {focus: true})

                        if (indexTableContent > -1) {
                            draft.tableContent[indexParentStatus].children[
                                indexTableContent
                            ] = content.children[0]
                        } else {
                            draft.tableContent[indexParentStatus].children.push(
                                content.children[0]
                            )
                        }
                    } else {
                        content.focus = true
                        draft.tableContent.push(content)
                    }
                }
            }
        )
    )
    // const expandedRowKeys: string[] = yield select(getExpandedRowKeysState);
    // if (!expandedRowKeys.includes(content.status.id)){
    //   yield put(priceChangeActions.setExpandedRowKeys([...expandedRowKeys, content.status.id]));
    // }
}

export const deleteApplicationTableData = (
    supplierId: string,
    applicationId: string,
    statusKey: string,
    dispatch: any
) => {
    dispatch(
        priceChangeApi.util.updateQueryData(
            "getApplicationsPriceChange",
            { supplierId: supplierId },
            (draft) => {
                const index = draft.dataApi.findIndex(
                    (s) => s.id === applicationId
                )
                if (index > -1) {
                    draft.dataApi.splice(index, 1)
                }

                const indexParentStatus = draft.tableContent.findIndex(
                    (s) => s.key === statusKey
                )
                if (indexParentStatus > -1) {
                    const indexTableContent = draft.tableContent[
                        indexParentStatus
                    ].children.findIndex(
                        (s) => s.applicationId === applicationId
                    )

                    if (indexTableContent > -1) {
                        draft.tableContent[indexParentStatus].children.splice(
                            indexTableContent,
                            1
                        )
                    }
                }
            }
        )
    )
}
