/* eslint-disable */

import React, { useState, useEffect, useCallback } from "react"
import { useSelector } from "react-redux"
import { IRootState } from "redux/reducers/state"
import { PenaltyRegistryForm } from "components/services/undersupply/penaltyRegistry"
import { DateFormat, IValue, PeriodTypeUndersupply } from "types"
import { Form, Spin } from "antd"
import { commonActions, servicesActions } from "redux/actions"
import dayjs from "dayjs"
import { PageHeaderPenaltyRegistryContainer } from "../pageHeaderPenaltyRegistry"
import { ParametersPenaltyRegistryContainer } from "../parametersPenaltyRegistry"
import { getScrollPaginationTable } from "modules/utils"
import { downloadFile } from "containers/main/excel"
import { undersupplyApi } from "api/undersupply/api"
import {
    IPenaltyRegistryAttachmentsDownloadApi,
    PenaltyRegistryResponse,
} from "api/undersupply/types"
import { useAppDispatch } from "redux/store"
import { openNotification } from "modules/common"

const defaultPeriod = () => {
    const startYear = dayjs().startOf("year")
    const endYear = dayjs().endOf("year")

    return {
        startDate: {
            dayjs: startYear,
            dateString: startYear.format(DateFormat.toStringDDDot),
        },
        endDate: {
            dayjs: endYear,
            dateString: endYear.format(DateFormat.toStringDDDot),
        },
    } as PeriodTypeUndersupply
}

const getSupplierSolutions = () => {
    return {
        offsetting: "Взаимозачет",
        payInvoice: "Оплатить счет",
        promoDiscount: "Скидка на промо",
    }
}

export const PenaltyRegistryContainer: React.FC<any> = (props) => {
    const dispatch = useAppDispatch()
    const instruction = useSelector(
        (state: IRootState) => state.common.instruction.penaltyregistry
    )
    const user = useSelector((state: IRootState) => state.user)
    const penaltyRegistryVisible = useSelector(
        (state: IRootState) => state.services.penaltyRegistryVisible
    )
    const segments = useSelector((state: IRootState) => state.common.segments)
    const [parametersVisible, setParametersVisible] = useState(false)

    const [filtersParams, setFiltersParams] = useState({
        period: defaultPeriod(),
        segmentsParamsValue: [],
        producersParamsValue: [],
        storeFormatsParamsValue: [],
        managerSolutionsStatusParamsValue: [],
        isPromo: null,
    })
    const [loading, setLoading] = useState(false)
    const [pageSize, setPageSize] = useState(10)

    const [managerSolutionsFilter, setManagerSolutionsFilter] = useState(
        [] as string[]
    )
    const {
        data: tableContent,
        refetch: getPenaltyRegistry,
        isFetching: tableLoading,
    } = undersupplyApi.endpoints.getPenaltyRegistry.useQuery({
        supplierCode: user.currentSupplier.id,
        periodStart: filtersParams.period.startDate.dateString,
        periodEnd: filtersParams.period.endDate.dateString,
        segments: filtersParams.segmentsParamsValue,
        producers: filtersParams.producersParamsValue,
        storeFormats: filtersParams.storeFormatsParamsValue,
        isPromo: filtersParams.isPromo,
        managerSolutionStatus: filtersParams.managerSolutionsStatusParamsValue,
    })

    const { data: paymentOptions, isFetching: paymentOptionsLoading } =
        undersupplyApi.endpoints.getPaymentsOptions.useQuery()

    const [penaltyRegistrySavePerformFetch] =
        undersupplyApi.endpoints.savePenaltyRegistry.useMutation()
    const [penaltyRegistryConfirmPerformFetch] =
        undersupplyApi.endpoints.confirmPenaltyRegistry.useMutation()
    const [penaltyRegistryDownloadPerformFetch] =
        undersupplyApi.endpoints.attachmentsPenaltyRegistryDownload.useLazyQuery()
    const [form] = Form.useForm()

    useEffect(() => {
        if (tableContent) fillFormInitialValues(tableContent)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tableContent])

    useEffect(() => {
        // TODO: перенести получение (помещение в редакс) сегментов во что-нибудь "общее"
        dispatch(commonActions.getSegments())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        let pagePagination = getScrollPaginationTable(
            "a-content",
            "penalty-table"
        ).pagination
        if (pagePagination) {
            setPageSize(pagePagination)
        }
        const filterSolution = tableContent?.reduce(
            (acc, element: PenaltyRegistryResponse) => {
                //@ts-ignore
                if (acc.map[element.managerSolution])
                    // если данный город уже был
                    return acc // ничего не делаем, возвращаем уже собранное
                //@ts-ignore
                acc.map[element.managerSolution] = true // помечаем как обработанный
                //@ts-ignore
                acc.solutions.push(element.managerSolution) // добавляем объект в массив
                return acc // возвращаем собранное
            },
            {
                map: {}, // здесь будут отмечаться обработанные города
                solutions: [], // здесь конечный массив уникальных городов
            }
        ).solutions
        setManagerSolutionsFilter(filterSolution ? filterSolution : []) // получаем конечный массив)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tableContent])

    // TODO: разрешено редактировать только со статусом "Выставлен штраф"!
    const isEditing = (record: PenaltyRegistryResponse) => record.isAvailable

    function fillFormInitialValues(result: PenaltyRegistryResponse[]) {
        let formInitialValues: any = {}
        if (result.length > 0) {
            result.forEach((element: PenaltyRegistryResponse) => {
                if (element.supplierSolutionId !== "")
                    formInitialValues[element.key] = element.supplierSolutionId
            })
        }
        form.setFieldsValue(formInitialValues)
    }

    const updatePenaltyRegistry = useCallback(
        (
            updateData: (cache: PenaltyRegistryResponse) => void,
            recordKey: string
        ) => {
            const index = tableContent?.findIndex(
                (item) => recordKey === item.key
            )
            if (index && index > -1) {
                dispatch(
                    undersupplyApi.util.updateQueryData(
                        "getPenaltyRegistry",
                        {
                            supplierCode: user.currentSupplier.id,
                            periodStart:
                                filtersParams.period.startDate.dateString,
                            periodEnd: filtersParams.period.endDate.dateString,
                            segments: filtersParams.segmentsParamsValue,
                            producers: filtersParams.producersParamsValue,
                            storeFormats: filtersParams.storeFormatsParamsValue,
                            isPromo: filtersParams.isPromo,
                            managerSolutionStatus:
                                filtersParams.managerSolutionsStatusParamsValue,
                        },
                        (penaltyRegistryCache) => {
                            updateData(penaltyRegistryCache[index])
                        }
                    )
                )
            }
        },
        [
            dispatch,
            filtersParams,
            // period.endDate.dateString,
            // period.startDate.dateString,
            tableContent,
            user.currentSupplier.id,
        ]
    )

    const supplierSolutionOnChangeHandler = useCallback(
        async (value: string, record: PenaltyRegistryResponse) => {
            if (value !== record.supplierSolutionId) {
                const segment: IValue | undefined = segments.find(
                    (el: IValue) => el.id === record.segmentId
                )
                if (segment === undefined) return
                setLoading(true)
                try {
                    let requestData: any = []
                    requestData.push({
                        supplier: user.currentSupplier.id,
                        date: record.date,
                        segment: segment.id,
                        supplierSolution: value ? value : "",
                        userUuid: user.uuid,
                        isPromo: record.isPromo,
                        producerCode: record.producerId,
                        formatId: record.formatId,
                    })
                    await penaltyRegistrySavePerformFetch(requestData).unwrap()
                    if (value !== undefined) {
                        const supplierSolutions = getSupplierSolutions()
                        updatePenaltyRegistry(
                            (cache: PenaltyRegistryResponse) => {
                                cache.supplierSolutionId = value
                                cache.supplierSolution =
                                    supplierSolutions[
                                        value as keyof typeof supplierSolutions
                                    ]
                            },
                            record.key
                        )
                    }
                } finally {
                    setLoading(false)
                }
            }
        },
        [
            penaltyRegistrySavePerformFetch,
            segments,
            updatePenaltyRegistry,
            user.currentSupplier.id,
            user.uuid,
        ]
    )

    const supplierSolutionOnClear = (record: PenaltyRegistryResponse) => {
        updatePenaltyRegistry((cache: PenaltyRegistryResponse) => {
            cache.supplierSolution = ""
            cache.supplierSolutionId = ""
        }, record.key)
    }

    const onCloseHandler = () => {
        dispatch(servicesActions.setPenaltyRegistryVisible(false))
    }

    const onConfirmHandler = useCallback(
        async (
            e: React.MouseEvent<HTMLElement> | undefined,
            record: PenaltyRegistryResponse
        ) => {
            const segment: IValue | undefined = segments.find(
                (el: IValue) => el.id === record.segmentId
            )
            if (segment === undefined) return
            setLoading(true)
            try {
                let requestData: any = []
                requestData.push({
                    supplierCode: user.currentSupplier.id,
                    date: record.date,
                    segmentCode: segment.id,
                    userUuid: user.uuid,
                    isPromo: record.isPromo,
                    producerCode: String(record.producerId),
                    formatId: record.formatId,
                })
                await penaltyRegistryConfirmPerformFetch(requestData).unwrap()
                // setChangeProps({ recordKey: record.key });
                const supplierSolutions = getSupplierSolutions()
                updatePenaltyRegistry((cache: PenaltyRegistryResponse) => {
                    cache.isAvailable = false
                    cache.supplierSolution =
                        supplierSolutions[
                            cache.supplierSolutionId as keyof typeof supplierSolutions
                        ]
                }, record.key)
            } finally {
                setLoading(false)
            }
        },
        [
            penaltyRegistryConfirmPerformFetch,
            segments,
            updatePenaltyRegistry,
            user.currentSupplier.id,
            user.uuid,
        ]
    )

    const downloadFileClick = useCallback(
        async (segment: string, date: string) => {
            setLoading(true)
            try {
                const response = await penaltyRegistryDownloadPerformFetch({
                    supplierCode: user.currentSupplier.id,
                    date: date,
                    segmentCode: segment,
                }).unwrap()
                if (!response.data.length) {
                    openNotification(
                        "error",
                        "Ошибка",
                        "Нет файлов для скачивания"
                    )
                    return
                }

                response.data.map((i: IPenaltyRegistryAttachmentsDownloadApi) =>
                    downloadFile(
                        i.base64,
                        "",
                        `${i.name}_${user.currentSupplier.value}.${i.extension}`
                    )
                )
            } finally {
                setLoading(false)
            }
        },
        [
            penaltyRegistryDownloadPerformFetch,
            user.currentSupplier.id,
            user.currentSupplier.value,
        ]
    )

    return (
        <div className="div-table">
            <Spin size="large" spinning={loading} delay={300}>
                <PageHeaderPenaltyRegistryContainer
                    setParametersVisible={setParametersVisible}
                    refreshTableContent={getPenaltyRegistry}
                    user={user}
                    instruction={instruction}
                />
                <ParametersPenaltyRegistryContainer
                    parametersVisible={parametersVisible}
                    setParametersVisible={setParametersVisible}
                    setFiltersParams={setFiltersParams}
                    period={filtersParams.period}
                />
                <div className="div-table__container">
                    <PenaltyRegistryForm
                        tableContent={tableContent ? tableContent : []}
                        form={form}
                        isEditing={isEditing}
                        supplierSolutionOnChangeHandler={
                            supplierSolutionOnChangeHandler
                        }
                        supplierSolutionOnClear={supplierSolutionOnClear}
                        penaltyRegistryVisible={penaltyRegistryVisible}
                        onCloseHandler={onCloseHandler}
                        onConfirmHandler={onConfirmHandler}
                        period={filtersParams.period}
                        // setPeriod={setPeriod}
                        loading={tableLoading}
                        pageSize={pageSize}
                        setPageSize={setPageSize}
                        downloadFileClick={downloadFileClick}
                        managerSolutionsFilter={managerSolutionsFilter}
                        paymentOptions={paymentOptions?.data}
                        paymentOptionsLoading={paymentOptionsLoading}
                    />
                </div>
            </Spin>
        </div>
    )
}
