/* eslint-disable */

import React, { useState, useEffect, useCallback, FC } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { openNotification } from "modules/common"
import dayjs, { Dayjs } from "dayjs"
import { ApplicationComponent } from "components/services/priceChange/application"
import {
    actionStatus,
    DateFormat,
    IChangeData,
    IChangePriceData,
    IValue,
    IWaresLists,
    StatusApplication,
    UploadCustomRequestType,
} from "types"
import { priceChangeActions } from "redux/actions"
import { Button, Form, InputNumber, Modal, Space } from "antd"
import { noWrapTitle } from "modules/utils"
import { CommentComponent } from "components/services/priceChange/application/comment"
import { HistoryComponent } from "components/services/priceChange/application/history"
import { downloadExcel, fileToBase64 } from "containers/main/excel"
import { ReactComponent as ButtonDeleteIcon } from "icons/delete.svg"
import {
    CheckOutlined,
    EditOutlined,
    ExclamationCircleOutlined,
} from "@ant-design/icons"
import { GroupContainer } from "./group"
import { priceChangeApi } from "api/priceChange/api"
import {
    IApplicationsApi,
    IApprovalApi,
    IChangeWaresPriceApi,
    IDataSendToApproveApplicationRequest,
    IPostApplicationRequest,
    IRegionPriceWaresApi,
    IRegionsPriceApi,
    IWaresListsApi,
    IWaresPriceHistoryRequest,
} from "api/priceChange/types"
import { getTableWaresListContent } from "api/priceChange/util"
import _ from "lodash"
import { useAppDispatch } from "redux/store"
import { COLOR_GREEN_BUTTON } from "const/constants"
import { useNavigate } from "react-router-dom"
import "./styles.css"

interface IApplicationContainerProps {
    applicationId: string
}

export const ApplicationContainer: FC<IApplicationContainerProps> = ({
    applicationId,
}) => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()

    const [form] = Form.useForm()
    const [formComment] = Form.useForm()
    const user = useSelector((state: IRootState) => state.user)
    const currentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier
    )
    const priceChangeState = useSelector(
        (state: IRootState) => state.priceChange
    )
    const [tableContent, setTableContent] = useState<IWaresLists[]>([])
    const [activeWares, setActiveWares] = useState(false)
    const [regions, setRegions] = useState([] as IValue[])
    const [approvalPositions, setApprovalPositions] = useState([] as string[])
    const [editPriceRows, setEditPriceRows] = useState([] as string[])
    const [visibleComment, setVisibleComment] = useState(false)
    const [commentParams, setCommentParams] = useState(
        {} as { rowIndex: number; regId: string; recordId: string }
    )
    const [visibleHistory, setVisibleHistory] = useState(false)
    const [historyParams, setHistoryParams] = useState(
        {} as IWaresPriceHistoryRequest
    )
    const [titleApplication, setTitleApplication] = useState("")
    const [editWaresGroup, setEditWaresGroup] = useState("")
    const [statusApplication, setStatusApplication] = useState({
        id: StatusApplication.formation,
        value: actionStatus.get(StatusApplication.formation)?.value,
    } as IValue)
    const [baseDocument, setBaseDocument] = useState({} as IValue)
    const [activeKey, setActiveKey] = useState("main")

    const [visibleGroup, setVisibleGroup] = useState(false)
    const [searchedColumn, setSearchedColumn] = useState("")

    const {
        data: { data: waresRulesPriceChange } = {},
        isFetching: isFetchingWaresRulesPriceChange,
    } = priceChangeApi.endpoints.getWaresRulesPriceChange.useQuery()

    const [excelApplicationDownloadPerformFetch] =
        priceChangeApi.endpoints.getExcelApplication.useLazyQuery()

    const [excelApplicationDownloadHistoryPerformFetch] =
        priceChangeApi.endpoints.getExcelApplicationWaresHistory.useLazyQuery()

    const [addPriceChangeApplicationPerformFetch] =
        priceChangeApi.endpoints.postApplication.useMutation()

    const [chgPriceChangeApplicationPerformFetch] =
        priceChangeApi.endpoints.putApplication.useMutation()

    const [reApprovePerformFetch] =
        priceChangeApi.endpoints.reApproveApplication.useMutation()

    const [sendToApprovePerformFetch] =
        priceChangeApi.endpoints.sendToApproveApplication.useMutation()

    const [cancelFormationPerformFetch] =
        priceChangeApi.endpoints.cancelFormationApplication.useMutation()

    const [excelUploadPerformFetch] =
        priceChangeApi.endpoints.excelUploadApplication.useMutation()

    const [waresListPerformFetch] =
        priceChangeApi.endpoints.getWaresList.useLazyQuery()

    const [applicationPerformFetch] =
        priceChangeApi.endpoints.getApplicationPriceChange.useLazyQuery()

    const [effectReloadApplication, setEffectReloadApplication] =
        useState(false)
    const checkWaresRules = useCallback(
        (record: IWaresLists, date?: Dayjs) => {
            if (
                !waresRulesPriceChange?.inflation &&
                !waresRulesPriceChange?.day
            ) {
                return { warning: false, desc: "" }
            }

            let warningInflation = false,
                warningDay = false,
                warning = false
            for (let i in record.regionsPrice) {
                const region = record.regionsPrice[i]
                // if (warningInflation) {
                if (warningInflation && warningDay) {
                    break
                }
                if (!region.newPrice) {
                    continue
                }
                if (
                    !warningInflation &&
                    (region.yearPrice *
                        (100 + waresRulesPriceChange?.inflation)) /
                        100 <
                        region.newPrice
                ) {
                    warningInflation = true
                }
                if (
                    !warningDay &&
                    date &&
                    date.diff(
                        dayjs(region.lastDate, "YYYY-MM-DDTHH:mm:ss"),
                        "days"
                    ) < waresRulesPriceChange?.day
                ) {
                    warningDay = true
                }
            }
            warning = warningInflation || warningDay
            let desc = ""
            if (warningInflation) {
                desc +=
                    "Общий уровень изменения цены за год не должен превышать процент инфляции(" +
                    waresRulesPriceChange?.inflation +
                    "%)."
            }
            if (warningDay) {
                desc +=
                    ' Цена не должна изменяться, если с момента последнего изменения цены не прошло "' +
                    waresRulesPriceChange?.day +
                    '" дней.'
            }
            return { warning: warning, desc: desc }
        },
        [waresRulesPriceChange?.day, waresRulesPriceChange?.inflation]
    )

    const updateWaresPrice = useCallback(
        (
            changedWaresPrice: { id: string; regId: string; price: number }[],
            changedWaresId: string[]
        ) => {
            const newPrice = changedWaresPrice.reduce(
                (a, v) => ({
                    ...a,
                    [nameNewPriceCommon(v.id, v.regId)]: v.price,
                }),
                {}
            )
            form.setFieldsValue({
                ...newPrice,
            })
            setEditPriceRows(changedWaresId)
        },
        [form]
    )
    const updateWaresTablePrice = useCallback(
        (result: IWaresListsApi[]) => {
            const data = getTableWaresListContent(result)
            updateWaresPrice(data.changedWaresPrice, data.changedWaresId)
            setTableContent(data.tableContent)
            setRegions(data.regions)
            setApprovalPositions(data.approvalPositions)
        },
        [updateWaresPrice]
    )
    const fetchDataApplication = useCallback(async () => {
        const responseApplication = await applicationPerformFetch({
            applicationId,
            activity: activeWares,
            searchedWares: searchedColumn,
        }).unwrap()

        form.setFieldsValue({
            direction: responseApplication.data.direction.id,
            dateFrom: responseApplication.data.dateFrom
                ? dayjs(
                      responseApplication.data.dateFrom,
                      "YYYY-MM-DDTHH:mm:ss"
                  )
                : "",
            // status: result.status.value,
            comment: responseApplication.data.comment,
            // ...newPrice
        })
        updateWaresTablePrice(responseApplication.data.waresList)
        setTitleApplication(
            "Заявка №" +
                responseApplication.data.number +
                " на изменение цен прайса " +
                responseApplication.data.priceList.value
        )
        setBaseDocument(responseApplication.data.base)
        setEditWaresGroup(responseApplication.data.priceList.id)
        setStatusApplication(responseApplication.data.status)
        dispatch(priceChangeActions.loadingApplicationModal(false))
    }, [
        activeWares,
        applicationPerformFetch,
        dispatch,
        form,
        applicationId,
        searchedColumn,
        updateWaresTablePrice,
    ])

    const fetchDataWaresList = useCallback(async () => {
        const responseWaresList = await waresListPerformFetch({
            supplierId: currentSupplier.id,
            waresGroup: priceChangeState.waresGroup?.id,
            activity: activeWares,
            searchedWares: searchedColumn,
        }).unwrap()

        setTitleApplication(
            "Заявка на изменение цен прайса " +
                (priceChangeState.waresGroup
                    ? priceChangeState.waresGroup.value
                    : "")
        )
        setEditPriceRows([])
        setTableContent(responseWaresList.tableContent)
        setRegions(responseWaresList.regions)
        setEditWaresGroup(
            priceChangeState.waresGroup ? priceChangeState.waresGroup.id : ""
        )
        dispatch(priceChangeActions.loadingApplicationModal(false))
    }, [
        activeWares,
        currentSupplier.id,
        dispatch,
        priceChangeState.waresGroup,
        searchedColumn,
        waresListPerformFetch,
    ])

    useEffect(() => {
        if (priceChangeState.viewApplicationAdd) {
            dispatch(priceChangeActions.loadingApplicationModal(true))
            try {
                if (applicationId) {
                    fetchDataApplication()
                } else {
                    fetchDataWaresList()
                }
            } finally {
                // dispatch(priceChangeActions.loadingApplicationModal(false));
            }
        }
    }, [
        currentSupplier,
        priceChangeState.viewApplicationAdd,
        priceChangeState.waresGroup,
        activeWares,
        applicationId,
        effectReloadApplication,
        applicationPerformFetch,
        waresListPerformFetch,
        searchedColumn,
        dispatch,
        form,
        updateWaresTablePrice,
        fetchDataApplication,
        fetchDataWaresList,
    ])

    function nameNewPriceCommon(id: string, regionId?: string) {
        return "priceCommon_" + id + "_" + regionId
    }
    const check = useCallback(
        (
            prevValues: any,
            currentValues: any,
            record: IWaresLists,
            regionId?: string
        ) => {
            const name = nameNewPriceCommon(record.id, regionId)
            return (
                (prevValues[name] || currentValues[name]) &&
                prevValues[name] !== currentValues[name]
            )
        },
        []
    )

    const countPer = useCallback(
        (record: IWaresLists, regionId?: string, price?: number) => {
            const newPrice = form.getFieldValue(
                nameNewPriceCommon(record.id, regionId)
            )
            return newPrice && price
                ? Number((newPrice / price) * 100 - 100).toFixed(2)
                : ""
        },
        [form]
    )
    const newTableData = useCallback(
        (key: string, records: IChangeData[], tableContent: IWaresLists[]) => {
            const newData = _.cloneDeep(tableContent)
            records.forEach((record) => {
                const t = newData.find((r) => r.id === record.recordId)
                if (t) {
                    t.regionsPrice.map((i: IRegionPriceWaresApi) => {
                        if (i.id === record.regionId) {
                            //@ts-ignore
                            i[key] = record.value
                        }
                        return i
                    })
                    if (key === "newPrice") {
                        const warning = checkWaresRules(
                            t,
                            form.getFieldValue("dateFrom")
                        )
                        t.warning = warning.warning
                        t.warningDescription = warning.desc
                    }
                }
            })
            return newData
        },
        [checkWaresRules, form]
    )
    const changeGroupApplication = (
        recordsPrice: IChangePriceData[],
        recordsComment: IChangeData[]
    ) => {
        const newData = onInputChangePrice(recordsPrice, true)
        const newData2 = newTableData("comment", recordsComment, newData)
        setTableContent(newData2)
    }

    const onInputChange = useCallback(
        (
            key: string,
            records: IChangeData[],
            dontNeedSetTableContent?: boolean
        ) => {
            const newData = newTableData(key, records, tableContent)
            if (!dontNeedSetTableContent) {
                setTableContent(newData)
            }
            return newData
        },
        [newTableData, tableContent]
    )

    const onInputChangePrice = useCallback(
        (records: IChangePriceData[], dontNeedSetTableContent?: boolean) => {
            const newData = onInputChange(
                "newPrice",
                records.map((record) => ({
                    //   index: record.index,
                    value: record.value,
                    regionId: record.regionId,
                    recordId: record.recordId,
                })),
                dontNeedSetTableContent
            )
            let array = [...editPriceRows]
            records.forEach((record) => {
                if (record.value) {
                    if (!editPriceRows.includes(record.recordId)) {
                        array.push(record.recordId)
                    }
                } else {
                    array = array.filter((i: string) => {
                        return i !== record.recordId
                    })
                }
            })
            setEditPriceRows(array)
            return newData
        },
        [editPriceRows, onInputChange]
    )

    const openCommentModal = useCallback(
        (
            rowIndex: number,
            regId: string,
            text: string | null | undefined,
            recordId: string
        ) => {
            formComment.setFieldsValue({ comment: text ? text : "" })
            setCommentParams({
                rowIndex: rowIndex,
                regId: regId,
                recordId: recordId,
            })
            setVisibleComment(true)
        },
        [formComment]
    )

    const getColumnsAdd = useCallback(
        (regions: IValue[], approvalPosition: string[]) => {
            function recordRegionPrice(record: IWaresLists, regionId: string) {
                return record.regionsPrice.find(
                    (i: IRegionPriceWaresApi) => i.id === regionId
                )
            }

            return regions.map((r: IValue) => {
                const column: any = [
                    {
                        title: noWrapTitle("Последние изменения"),
                        children: [
                            {
                                title: noWrapTitle("Цена (текущая)"),
                                align: "right",
                                width: 120,
                                render: (
                                    column: IWaresLists,
                                    record: IWaresLists,
                                    index: number
                                ) => {
                                    const price = recordRegionPrice(
                                        record,
                                        r.id
                                    )
                                    return price?.lastPrice
                                },
                            },
                            {
                                title: noWrapTitle("Дата"),
                                // dataIndex: 'lastDateCommon',
                                // key: 'lastDateCommon',
                                align: "left",
                                width: 90,
                                render: (
                                    column: IWaresLists,
                                    record: IWaresLists,
                                    index: number
                                ) => {
                                    const price = recordRegionPrice(
                                        record,
                                        r.id
                                    )
                                    return price?.lastDate
                                        ? dayjs(
                                              price.lastDate,
                                              "YYYY-MM-DDTHH:mm:ss"
                                          ).format("DD.MM.YYYY")
                                        : ""
                                },
                            },
                        ],
                    },
                    {
                        title: noWrapTitle("Новая цена"),
                        align: "right",
                        width: 120,
                        render: (
                            column: IWaresLists,
                            record: IWaresLists,
                            index: number
                        ) => {
                            const price = recordRegionPrice(record, r.id)
                            return actionStatus
                                .get(statusApplication.id as StatusApplication)
                                ?.access.includes("edit") ? (
                                <Form.Item
                                    name={nameNewPriceCommon(record.id, r.id)}
                                >
                                    <InputNumber
                                        className="ApplicationContainer__newPrice"
                                        min="0"
                                        type="number"
                                        style={{ width: "100%" }}
                                        onWheel={(e) => e.currentTarget.blur()}
                                        onChange={(value: string | null) =>
                                            onInputChangePrice([
                                                {
                                                    index: index,
                                                    value: value ? value : "",
                                                    regionId: r.id,
                                                    recordId: record.id,
                                                },
                                            ])
                                        }
                                    />
                                </Form.Item>
                            ) : (
                                price?.newPrice
                            )
                        },
                    },
                    {
                        title: noWrapTitle("Комментарий"),
                        // dataIndex: 'comment',
                        // key: 'comment',
                        align: "right",
                        width: 120,
                        className: "comment",
                        render: (
                            column: IWaresLists,
                            record: IWaresLists,
                            index: number
                        ) => {
                            const price = recordRegionPrice(record, r.id)
                            return (
                                <Space>
                                    <span
                                        data-region={r.id}
                                        style={{ whiteSpace: "nowrap" }}
                                    >
                                        {price?.comment}
                                    </span>
                                    {actionStatus
                                        .get(
                                            statusApplication.id as StatusApplication
                                        )
                                        ?.access.includes("edit") ? (
                                        <Button
                                            title="Редактировать комментарий"
                                            icon={
                                                <EditOutlined rev={undefined} />
                                            }
                                            style={{
                                                color: COLOR_GREEN_BUTTON,
                                            }}
                                            ghost={true}
                                            shape="circle"
                                            onClick={() => {
                                                openCommentModal(
                                                    index,
                                                    r.id,
                                                    price?.comment,
                                                    record.id
                                                )
                                            }}
                                        />
                                    ) : (
                                        ""
                                    )}
                                </Space>
                            )
                        },
                    },
                    {
                        title: (
                            <span style={{ whiteSpace: "nowrap" }}>
                                Цена на <br /> начало года
                            </span>
                        ),
                        // dataIndex: 'yearPriceCommon',
                        // key: 'yearPriceCommon',
                        align: "right",
                        width: 95,
                        render: (
                            column: IWaresLists,
                            record: IWaresLists,
                            index: number
                        ) => {
                            const price = recordRegionPrice(record, r.id)
                            return price?.yearPrice
                        },
                    },
                    {
                        title: noWrapTitle("Процент изменения цены"),
                        children: [
                            {
                                title: noWrapTitle("от текущей"),
                                dataIndex: "id",
                                key: "id",
                                align: "right",
                                width: 90,
                                render: (id: string, record: IWaresLists) => {
                                    return (
                                        <Form.Item
                                            shouldUpdate={(
                                                prevValues,
                                                currentValues
                                            ) =>
                                                check(
                                                    prevValues,
                                                    currentValues,
                                                    record,
                                                    r.id
                                                )
                                            }
                                        >
                                            {() => {
                                                return countPer(
                                                    record,
                                                    r.id,
                                                    record.regionsPrice.find(
                                                        (
                                                            i: IRegionPriceWaresApi
                                                        ) => i.id === r.id
                                                    )?.lastPrice
                                                )
                                            }}
                                        </Form.Item>
                                    )
                                },
                            },
                            {
                                title: noWrapTitle("от начала года"),
                                dataIndex: "newPerYear",
                                key: "newPerYear",
                                align: "right",
                                width: 110,
                                render: (id: string, record: IWaresLists) => {
                                    return (
                                        <Form.Item
                                            shouldUpdate={(
                                                prevValues,
                                                currentValues
                                            ) =>
                                                check(
                                                    prevValues,
                                                    currentValues,
                                                    record,
                                                    r.id
                                                )
                                            }
                                        >
                                            {() => {
                                                return countPer(
                                                    record,
                                                    r.id,
                                                    record.regionsPrice.find(
                                                        (
                                                            i: IRegionPriceWaresApi
                                                        ) => i.id === r.id
                                                    )?.yearPrice
                                                )
                                            }}
                                        </Form.Item>
                                    )
                                },
                            },
                        ],
                    },
                ]
                if (approvalPosition.length) {
                    column.push({
                        title: "История согласования",
                        children: approvalPosition.reduce(
                            (prev: any, curr: string) => {
                                return [
                                    ...prev,
                                    {
                                        title: curr,
                                        align: "center",
                                        className: "min-width",
                                        width: 120,
                                        render: (
                                            column: IWaresLists,
                                            record: IWaresLists,
                                            index: number
                                        ) => {
                                            const price = recordRegionPrice(
                                                record,
                                                r.id
                                            )
                                            const currApproval = Array.isArray(
                                                price?.approval
                                            )
                                                ? price?.approval
                                                : []
                                            const approval = currApproval?.find(
                                                (a: IApprovalApi) =>
                                                    a?.position === curr
                                            )
                                            return approval?.approval ? (
                                                <CheckOutlined
                                                    style={{ color: "green" }}
                                                    rev={undefined}
                                                />
                                            ) : (
                                                <ButtonDeleteIcon />
                                            )
                                        },
                                    },
                                    {
                                        title: "Комментарий",
                                        align: "right",
                                        className: "min-width",
                                        width: 120,
                                        render: (
                                            column: IWaresLists,
                                            record: IWaresLists,
                                            index: number
                                        ) => {
                                            const price = recordRegionPrice(
                                                record,
                                                r.id
                                            )
                                            const currApproval = Array.isArray(
                                                price?.approval
                                            )
                                                ? price?.approval
                                                : []
                                            const approval = currApproval?.find(
                                                (a: IApprovalApi) =>
                                                    a?.position === curr
                                            )
                                            return approval?.comment
                                        },
                                    },
                                ]
                            },
                            []
                        ),
                    })
                }
                return {
                    title: r.value,
                    children: column,
                }
            })
        },
        [
            check,
            countPer,
            onInputChangePrice,
            openCommentModal,
            statusApplication.id,
        ]
    )

    const handleCloseModal = () => {
        dispatch(priceChangeActions.setViewApplicationAdd(false))
        dispatch(priceChangeActions.setEditApplicationID([""]))
        dispatch(priceChangeActions.reLoadApplications(true))
        setTableContent([])
        setRegions([])
        setApprovalPositions([])
        setEditPriceRows([])
        setEditWaresGroup("")
        setStatusApplication({
            id: StatusApplication.formation,
            value: actionStatus.get(StatusApplication.formation)?.value,
        } as IValue)
        setBaseDocument({} as IValue)
        setActiveKey("main")
        form.resetFields()
        navigate("/services/priceChange")
    }

    const closeModal = () => {
        if (priceChangeState.editApplicationId.length > 1) {
            const remainingApplications =
                priceChangeState.editApplicationId.filter(
                    (id) => id !== applicationId
                )
            dispatch(
                priceChangeActions.setEditApplicationID(remainingApplications)
            )
        } else {
            handleCloseModal()
        }
    }

    const applyParameters = useCallback(
        async (
            requestData: IPostApplicationRequest,
            funcAfter?: (applicationList: IApplicationsApi[]) => void
        ) => {
            try {
                let statusId = ""
                let applicationIdLocal = [""]
                let list: IApplicationsApi[] = []
                if (applicationId) {
                    const response1 =
                        await chgPriceChangeApplicationPerformFetch({
                            applicationId: applicationId,
                            body: requestData,
                            oldStatus: statusApplication.id,
                        }).unwrap()
                    statusId = response1.dataApi[0].status.id
                    applicationIdLocal = [applicationId]
                } else {
                    const response2 =
                        await addPriceChangeApplicationPerformFetch(
                            requestData
                        ).unwrap()
                    const { dataApi } = response2
                    if (dataApi?.length > 1) {
                        applicationIdLocal = dataApi.map((el) => el.id)
                    } else {
                        applicationIdLocal = [dataApi[0].id]
                    }
                    statusId = dataApi[0].status.id
                    list = dataApi
                }

                if (funcAfter) {
                    if (
                        applicationIdLocal?.length === 1 &&
                        applicationIdLocal[0] === applicationId
                    ) {
                        setEffectReloadApplication(!effectReloadApplication)
                    } else {
                        dispatch(
                            priceChangeActions.setEditApplicationID(
                                applicationIdLocal
                            )
                        )
                    }
                    funcAfter(list)
                } else {
                    if (statusId === StatusApplication.formation) {
                        const notificationText = list.map(
                            (el: IApplicationsApi) => (
                                <div key={el.id} style={{ marginBottom: 12 }}>
                                    <p style={{ margin: 0 }}>
                                        Создана заявка {el.name}.
                                    </p>
                                    <p style={{ margin: 0 }}>
                                        Номер заявки: {el.number} от{" "}
                                        {dayjs(
                                            el.date,
                                            DateFormat.toStringYYY
                                        ).format("DD.MM.YYYY")}
                                        .
                                    </p>
                                    <p style={{ margin: 0 }}>
                                        Статус: {el?.status?.value || ""}
                                    </p>
                                </div>
                            )
                        )
                        openNotification("success", "Готово", notificationText)
                    }

                    handleCloseModal()
                }

                if (!priceChangeState.expandedRowKeys.includes(statusId)) {
                    dispatch(
                        priceChangeActions.setExpandedRowKeys([
                            ...priceChangeState.expandedRowKeys,
                            statusId,
                        ])
                    )
                }
            } finally {
                dispatch(priceChangeActions.loadingApplicationModal(false))
            }
        },
        [
            addPriceChangeApplicationPerformFetch,
            chgPriceChangeApplicationPerformFetch,
            handleCloseModal,
            dispatch,
            effectReloadApplication,
            applicationId,
            priceChangeState.expandedRowKeys,
            statusApplication.id,
        ]
    )

    const validateContent = useCallback(
        (
            status: string,
            funcAfter?: (applicationList: IApplicationsApi[]) => void
        ) => {
            try {
                dispatch(priceChangeActions.loadingApplicationModal(true))
                form.validateFields()
                    .then(async (values) => {
                        if (!editPriceRows.length) {
                            openNotification(
                                "error",
                                "Ошибка при сохранении заявки",
                                "Нет данных для изменения"
                            )
                            dispatch(
                                priceChangeActions.loadingApplicationModal(
                                    false
                                )
                            )
                            return false
                        }

                        const changeWaresPrice: IChangeWaresPriceApi[] = []
                        let warningText: string[] = []
                        tableContent.forEach((record: IWaresLists) => {
                            if (editPriceRows.includes(record.id)) {
                                if (record.warning) {
                                    warningText.push(
                                        "(" +
                                            record.code +
                                            ") " +
                                            record.name +
                                            ": " +
                                            record.warningDescription
                                    )
                                }
                                const regionsPrice: IRegionsPriceApi[] = []
                                record.regionsPrice.forEach(
                                    (p: IRegionPriceWaresApi) => {
                                        if (p.newPrice)
                                            regionsPrice.push({
                                                id: p.id,
                                                newPrice: p.newPrice,
                                                comment: p.comment ?? "",
                                                lastPrice: p.lastPrice,
                                                lastDate: p.lastDate,
                                                yearPrice: p.yearPrice,
                                            })
                                    }
                                )
                                changeWaresPrice.push({
                                    id: record.id,
                                    regions: regionsPrice,
                                })
                            }
                        })

                        const requestData: IPostApplicationRequest = {
                            supplierCode: currentSupplier.id,
                            status: status,
                            comment: values.comment,
                            direction: values.direction,
                            priceGroup: editWaresGroup,
                            dateFrom: values.dateFrom.format(
                                DateFormat.toStringYYY
                            ),
                            changeWares: changeWaresPrice,
                        }

                        if (warningText.length) {
                            Modal.confirm({
                                title: "Противоречия условиям изменения цены",
                                content: (
                                    <Space direction="vertical">
                                        {warningText.map((w) => w)}
                                    </Space>
                                ),
                                width: 500,
                                centered: true,
                                icon: (
                                    <ExclamationCircleOutlined
                                        rev={undefined}
                                    />
                                ),
                                okText: "Подтвердить",
                                onOk() {
                                    applyParameters(requestData, funcAfter)
                                },
                            })
                        } else {
                            applyParameters(requestData, funcAfter)
                        }
                    })
                    .catch(() => {})
            } finally {
                dispatch(priceChangeActions.loadingApplicationModal(false))
            }
        },
        [
            applyParameters,
            currentSupplier.id,
            dispatch,
            editPriceRows,
            editWaresGroup,
            form,
            tableContent,
        ]
    )

    const closeModalComment = useCallback(() => {
        setVisibleComment(false)
        setCommentParams(
            {} as { rowIndex: number; regId: string; recordId: string }
        )
        formComment.resetFields()
    }, [formComment])

    const applyParametersComment = useCallback(() => {
        formComment
            .validateFields()
            .then((values) => {
                onInputChange("comment", [
                    {
                        // index: commentParams.rowIndex,
                        value: values.comment,
                        regionId: commentParams.regId,
                        recordId: commentParams.recordId,
                    },
                ])
                closeModalComment()
            })
            .catch((error) => {})
    }, [
        closeModalComment,
        commentParams.recordId,
        commentParams.regId,
        // commentParams.rowIndex,
        formComment,
        onInputChange,
    ])

    const historyClick = useCallback(
        (record: IWaresLists) => {
            setVisibleHistory(true)
            setHistoryParams({
                supplierId: currentSupplier.id,
                wares: record.code,
                waresGroup: editWaresGroup,
            })
        },
        [currentSupplier.id, editWaresGroup]
    )

    const closeModalHistory = useCallback(() => {
        setVisibleHistory(false)
    }, [])

    const uploadExcel = async (options: UploadCustomRequestType) => {
        const { file } = options
        await fileToBase64(file).then(async (fileBase64: string | unknown) => {
            if (typeof fileBase64 !== "string") return
            const k = "base64,"
            const i = fileBase64.indexOf(k)
            if (i === -1) return
            dispatch(priceChangeActions.loadingApplicationModal(true))
            try {
                const response = await excelUploadPerformFetch({
                    supplierId: currentSupplier.id,
                    waresGroup: editWaresGroup,
                    applicationId: applicationId,
                    data: fileBase64.slice(i + k.length),
                }).unwrap()
                updateWaresPrice(
                    response.changedWaresPrice,
                    response.changedWaresId
                )
                setTableContent(response.tableContent)
                openNotification("success", "Готово", "Файл загружен")
            } finally {
                dispatch(priceChangeActions.loadingApplicationModal(false))
            }
        })
        // .catch((e) => {
        //   dispatch(priceChangeActions.loadingApplicationModal(false));
        //   openNotification("error", "Ошибка", e);
        // });
    }

    const handleClickDownloadExcel = useCallback(async () => {
        dispatch(priceChangeActions.loadingApplicationModal(true))
        try {
            const response =
                await excelApplicationDownloadPerformFetch(
                    applicationId
                ).unwrap()

            downloadExcel(
                response.data,
                `Заявка на изменение цен прайса_${currentSupplier.value}.xlsx`,
                () =>
                    dispatch(priceChangeActions.loadingApplicationModal(false))
            )
        } finally {
            dispatch(priceChangeActions.loadingApplicationModal(false))
        }
    }, [
        currentSupplier.value,
        dispatch,
        excelApplicationDownloadPerformFetch,
        applicationId,
    ])

    const reApproveClick = useCallback(async () => {
        try {
            dispatch(priceChangeActions.loadingApplicationModal(true))
            const response = await reApprovePerformFetch({
                priceChangeAppId: applicationId,
                userUuid: user.uuid,
                supplierId: currentSupplier.id,
            }).unwrap()
            dispatch(
                priceChangeActions.setEditApplicationID([
                    response.dataApi[0].id,
                ])
            )

            if (
                !priceChangeState.expandedRowKeys.includes(
                    response.dataApi[0].status.id
                )
            ) {
                dispatch(
                    priceChangeActions.setExpandedRowKeys([
                        ...priceChangeState.expandedRowKeys,
                        response.dataApi[0].status.id,
                    ])
                )
            }
        } finally {
            dispatch(priceChangeActions.loadingApplicationModal(false))
        }
    }, [
        currentSupplier.id,
        dispatch,
        applicationId,
        priceChangeState.expandedRowKeys,
        reApprovePerformFetch,
        user.uuid,
    ])

    const cancelFormationClick = useCallback(async () => {
        dispatch(priceChangeActions.loadingApplicationModal(true))
        try {
            const response = await cancelFormationPerformFetch({
                priceChangeAppId: applicationId,
                userUuid: user.uuid,
                supplierId: currentSupplier.id,
            }).unwrap()
            if (applicationId === response.dataApi[0].id) {
                setEffectReloadApplication(!effectReloadApplication)
            } else {
                dispatch(
                    priceChangeActions.setEditApplicationID([
                        response.dataApi[0].id,
                    ])
                )
            }

            if (
                !priceChangeState.expandedRowKeys.includes(
                    response.dataApi[0].status.id
                )
            ) {
                dispatch(
                    priceChangeActions.setExpandedRowKeys([
                        ...priceChangeState.expandedRowKeys,
                        response.dataApi[0].status.id,
                    ])
                )
            }

            closeModal()
        } finally {
            dispatch(priceChangeActions.loadingApplicationModal(false))
        }
    }, [
        cancelFormationPerformFetch,
        currentSupplier.id,
        dispatch,
        effectReloadApplication,
        applicationId,
        priceChangeState.expandedRowKeys,
        user.uuid,
    ])

    const sendToApproveClick = useCallback(() => {
        dispatch(priceChangeActions.loadingApplicationModal(true))
        form.validateFields()
            .then(async (values) => {
                const changeWaresPrice: IChangeWaresPriceApi[] = []

                tableContent.forEach((record: IWaresLists) => {
                    if (editPriceRows.includes(record.id)) {
                        const regionsPrice: IRegionsPriceApi[] = []
                        record.regionsPrice.forEach(
                            (p: IRegionPriceWaresApi) => {
                                if (p.newPrice)
                                    regionsPrice.push({
                                        id: p.id,
                                        newPrice: p.newPrice,
                                        comment: p.comment ?? "",
                                        lastPrice: p.lastPrice,
                                        lastDate: p.lastDate,
                                        yearPrice: p.yearPrice,
                                    })
                            }
                        )
                        changeWaresPrice.push({
                            id: record.id,
                            regions: regionsPrice,
                        })
                    }
                })

                const requestData: IDataSendToApproveApplicationRequest[] = [
                    {
                        supplierCode: currentSupplier.id,
                        direction: values.direction,
                        comment: values.comment,
                        priceGroup: editWaresGroup,
                        dateFrom: values.dateFrom.format(
                            DateFormat.toStringYYY
                        ),
                        changeWares: changeWaresPrice,
                        status: StatusApplication.reApprove,
                        priceChangeAppId: applicationId,
                    },
                ]

                try {
                    const response = await sendToApprovePerformFetch({
                        priceChangeAppId: applicationId,
                        userUuid: user.uuid,
                        data: requestData,
                        supplierId: currentSupplier.id,
                        oldStatus: statusApplication.id,
                    }).unwrap()

                    closeModal()

                    if (
                        !priceChangeState.expandedRowKeys.includes(
                            response.dataApi[0].status.id
                        )
                    ) {
                        dispatch(
                            priceChangeActions.setExpandedRowKeys([
                                ...priceChangeState.expandedRowKeys,
                                response.dataApi[0].status.id,
                            ])
                        )
                    }
                } finally {
                    dispatch(priceChangeActions.loadingApplicationModal(false))
                }
            })
            .catch(() => {
                dispatch(priceChangeActions.loadingApplicationModal(false))
            })
    }, [
        handleCloseModal,
        currentSupplier.id,
        dispatch,
        editPriceRows,
        editWaresGroup,
        form,
        applicationId,
        priceChangeState.expandedRowKeys,
        sendToApprovePerformFetch,
        statusApplication.id,
        tableContent,
        user.uuid,
    ])

    const groupClick = useCallback(() => {
        setVisibleGroup(true)
    }, [])

    const confirmSearch = useCallback((value: string, field: string) => {
        setSearchedColumn(value)
    }, [])

    const handleClickDownloadHistoryExcel = useCallback(async () => {
        dispatch(priceChangeActions.loadingApplicationModal(true))
        try {
            const response =
                await excelApplicationDownloadHistoryPerformFetch(
                    historyParams
                ).unwrap()

            downloadExcel(
                response.data,
                `История изменения цены прайс-листа_${historyParams.wares}_${currentSupplier.value}.xlsx`,
                () =>
                    dispatch(priceChangeActions.loadingApplicationModal(false))
            )
        } finally {
            dispatch(priceChangeActions.loadingApplicationModal(false))
        }
    }, [
        currentSupplier.value,
        dispatch,
        excelApplicationDownloadHistoryPerformFetch,
        historyParams,
    ])

    return (
        <>
            <ApplicationComponent
                isLoading={
                    priceChangeState.loadingApplicationModal ||
                    isFetchingWaresRulesPriceChange
                }
                closeModal={closeModal}
                data={tableContent}
                applyParameters={validateContent}
                form={form}
                waresGroup={priceChangeState.waresGroup?.value}
                setActiveWares={setActiveWares}
                activeWares={activeWares}
                regions={regions}
                getColumnsAdd={getColumnsAdd}
                approvalPositions={approvalPositions}
                openCommentModal={openCommentModal}
                historyClick={historyClick}
                titleApplication={titleApplication}
                uploadExcel={uploadExcel}
                handleClickDownloadExcel={handleClickDownloadExcel}
                sendToApproveClick={sendToApproveClick}
                reApproveClick={reApproveClick}
                cancelFormationClick={cancelFormationClick}
                statusApplication={statusApplication}
                groupClick={groupClick}
                editApplicationId={applicationId}
                baseDocument={baseDocument}
                confirmSearch={confirmSearch}
                activeKey={activeKey}
                setActiveKey={setActiveKey}
            />
            <CommentComponent
                form={formComment}
                closeModal={closeModalComment}
                visible={visibleComment}
                applyParameters={applyParametersComment}
            />
            <HistoryComponent
                loading={priceChangeState.loadingApplicationModal}
                closeModal={closeModalHistory}
                visible={visibleHistory}
                historyParams={historyParams}
                handleClickDownloadHistoryExcel={
                    handleClickDownloadHistoryExcel
                }
            />
            <GroupContainer
                setVisibleGroup={setVisibleGroup}
                visibleGroup={visibleGroup}
                data={tableContent}
                regions={regions}
                formApplication={form}
                nameNewPriceCommon={nameNewPriceCommon}
                changeGroupApplication={changeGroupApplication}
            />
        </>
    )
}
