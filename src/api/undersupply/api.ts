/* eslint-disable */

import { apiSlice } from "api/apiSlice"
import { ICommonResponse } from "api/types"
import { downloadBlobFile } from "containers/main/excel"
import { uuidv4 } from "modules/undersupply"
import dayjs from "dayjs"
import { DateFormat, PenaltyRegistrySupplierTableContentApiType } from "types"
import {
    ExcelDownloadRequest,
    ExcelUploadRequest,
    ExcelUploadResponse,
    BatchParametersResponse,
    BatchParametersRequest,
    ChangeOrderStatusRequest,
    PenaltyInfoRequest,
    PenaltyInfoResponse,
    PenaltyRegistryRequest,
    PenaltyRegistryResponse,
    PaymentOptionsResponse,
    PenaltyRegistrySaveRequest,
    PenaltyRegistryConfirmRequest,
    AttacmentsPenaltyRegistryDownloadRequest,
    AttacmentsPenaltyRegistryDownloadResponse,
    UndersupplyReportRequest,
    IUndersupplyReportInfoApi,
    UndersupplyReportResponse,
    UndersupplyTableRequest,
    IUndersupplyTableContentApi,
    IUndersupplyTableResponse,
    IUndersupplyTableItemApi,
    ReasonsResponse,
    // PenaltyRegistryResponse,
} from "./types"

export const undersupplyApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getUndersupplyTable: builder.query<
            IUndersupplyTableResponse,
            UndersupplyTableRequest
        >({
            query: (params) => {
                return {
                    url: `/undersupply/supplier/tablecomposition/${params.supplierCode}/${params.orderStatus}/${params.dateFrom}/${params.dateTo}`,
                    params: {
                        ...(params.limit ? { limit: params.limit } : {}),
                        ...(params.offset ? { offset: params.offset } : {}),
                        ...(params.sort ? { sort: params.sort } : {}),
                        ...(params.stores ? { stores: params.stores } : {}),
                        ...(params.orderNumber
                            ? { orderNumber: params.orderNumber }
                            : {}),
                        ...(params.ttnNumber
                            ? { ttnNumber: params.ttnNumber }
                            : {}),
                        ...(params.code ? { code: params.code } : {}),
                        ...(params.name ? { name: params.name } : {}),
                        ...(params.producers
                            ? { producers: params.producers }
                            : {}),
                    },
                    method: "GET",
                }
            },
            transformResponse: (response: {
                data: IUndersupplyTableContentApi
            }) => {
                let tableContent: IUndersupplyTableResponse = {
                    orders: [],
                    totalCount: response.data.totalCount,
                }
                response.data.orders.forEach(
                    (element: IUndersupplyTableItemApi) => {
                        tableContent.orders.push({
                            key: uuidv4(),
                            orderDate: element.supplierOrder.value,
                            orderNumber: element.supplierOrder.id,
                            store: element.store.value,
                            ttnNumber: element.numberTtn,
                            receiptDatePlan: dayjs(
                                element.receiptDate,
                                "YYYY-MM-DDTHH:mm:ss"
                            ).format(DateFormat.toStringDDDot),
                            receiptDateFact: element.documentDate,
                            name: element.nomenclature.value,
                            code: element.nomenclature.id,
                            producer: element.producer.value,
                            quantity: element.quantity,
                            sum: element.sum,
                        })
                    }
                )
                return tableContent
            },
        }),
        // excelDownload: builder.query<ExcelDownloadResponse, ExcelDownloadRequest>({
        //   query: (params) => {
        //     return {
        //       url: `/undersupply/excel/supplier/${params.orderStatus}/${params.currentSupplier.id}/${params.storeCode}/${params.itemCode}/${params.orderNumber}/${params.orderDate}`,
        //       //   params: {'test': 'test'},
        //       method: "GET",
        //     };
        //   },
        // }),
        excelDownloadBlob: builder.mutation<any, ExcelDownloadRequest>({
            query: (params) => {
                return {
                    url: `/undersupply/excel/supplier/${params.orderStatus}/${params.currentSupplier.id}/${params.storeCode}/${params.itemCode}/${params.orderNumber}/${params.orderDate}`,
                    responseHandler: async (response: any) =>
                        downloadBlobFile(
                            await response.blob(),
                            `Недопоставки_${params.currentSupplier.value}.xlsx`
                        ),
                    cache: "no-cache",
                    method: "GET",
                }
            },
        }),
        excelUpload: builder.query<ExcelUploadResponse, ExcelUploadRequest>({
            query: (body) => {
                return {
                    url: `/undersupply/excel/upload`,
                    method: "POST",
                    body: body,
                }
            },
        }),
        getBatchParameters: builder.query<
            BatchParametersResponse,
            BatchParametersRequest
        >({
            query: (params) =>
                `/undersupply/operations/batch/parameters/${params.orderNumber}/${params.orderDate}/${params.productCode}/${params.orderStatus}/${params.receiptDate}/${params.periodStart}/${params.periodEnd}`,
        }),
        changeOrderStatus: builder.mutation<
            ICommonResponse,
            ChangeOrderStatusRequest
        >({
            query: (body) => {
                return {
                    url: `/undersupply/order/status`,
                    method: "POST",
                    body: body,
                }
            },
        }),
        getPenaltyInfo: builder.query<PenaltyInfoResponse, PenaltyInfoRequest>({
            query: (params) =>
                `/undersupply/penalty/information/supplier/${params.supplierCode}`,
        }),
        getPenaltyRegistry: builder.query<
            PenaltyRegistryResponse[],
            PenaltyRegistryRequest
        >({
            // query: (params) =>
            //     `/undersupply/penalty/registry/supplier/${params.supplierCode}/${params.periodStart}/${params.periodEnd}`,
            query: (params) => {
                let url = `/undersupply/penalty/registry/supplier/${params.supplierCode}/${params.periodStart}/${params.periodEnd}`
                let queryParams = new URLSearchParams()

                if (params.segments && params.segments.length > 0) {
                    queryParams.append("segments", params.segments.join(","))
                }

                if (params.producers && params.producers.length > 0) {
                    queryParams.append("producers", params.producers.join(","))
                }

                if (params.storeFormats && params.storeFormats.length > 0) {
                    queryParams.append(
                        "storeFormats",
                        params.storeFormats.join(",")
                    )
                }

                if (params.isPromo !== null && params.isPromo !== undefined) {
                    queryParams.append("isPromo", params.isPromo.toString())
                }

                if (
                    params.managerSolutionStatus &&
                    params.managerSolutionStatus.length > 0
                ) {
                    queryParams.append(
                        "managerSolutions",
                        params.managerSolutionStatus.join(",")
                    )
                }

                return (url += `?${queryParams.toString()}`)
            },
            transformResponse: (response: {
                data: PenaltyRegistrySupplierTableContentApiType[]
            }) => {
                const data: PenaltyRegistryResponse[] = response.data.map(
                    (element: PenaltyRegistrySupplierTableContentApiType) => ({
                        key: uuidv4(),
                        date: element.date,
                        segment: element.segment.value,
                        segmentId: element.segment.id,
                        serviceLevel: element.pureServiceLevel,
                        quantity: element.undersupplyQuantity,
                        sum: element.undersupplySum,
                        penaltyPercentage: element.penaltyPercentage,
                        penaltySum: element.penaltyAmount,
                        managerSolution: element.managerSolution.value,
                        amountToPay: element.amountToPay,
                        comment: element.comment,
                        supplierSolution: element.supplierSolution.value,
                        supplierSolutionId: element.supplierSolution.id,
                        isAvailable: element.isAvailable,
                        attachments: element.attachments,
                        isPromo: element.isPromo,
                        promoValue: element.isPromo ? "да" : "нет",
                        format: element.storeFormat.value,
                        formatId: element.storeFormat.id,
                        producer: element.producer.value,
                        producerId: element.producer.id,
                    })
                )
                return data
            },
        }),
        getPaymentsOptions: builder.query<PaymentOptionsResponse, void>({
            query: () => `/undersupply/penalty/supplier/paymentoptions`,
        }),
        savePenaltyRegistry: builder.mutation<
            ICommonResponse,
            PenaltyRegistrySaveRequest[]
        >({
            query: (body) => {
                return {
                    url: `/undersupply/penalty/registry/supplier/save`,
                    method: "POST",
                    body: body,
                }
            },
        }),
        confirmPenaltyRegistry: builder.mutation<
            ICommonResponse,
            PenaltyRegistryConfirmRequest[]
        >({
            query: (body) => {
                return {
                    url: `/undersupply/penalty/registry/supplier/confirm`,
                    method: "POST",
                    body: body,
                }
            },
        }),
        attachmentsPenaltyRegistryDownload: builder.query<
            AttacmentsPenaltyRegistryDownloadResponse,
            AttacmentsPenaltyRegistryDownloadRequest
        >({
            query: (params) => {
                return {
                    url: `/undersupply/penalty/registry/attachments/${params.supplierCode}/${params.date}/${params.segmentCode}`,
                    //   params: {'test': 'test'},
                    method: "GET",
                }
            },
        }),
        getUndersupplyReport: builder.query<
            UndersupplyReportResponse[],
            UndersupplyReportRequest
        >({
            query: (params) => {
                return {
                    url: `/undersupply/reports/actual_service_level/${params.supplierCode}`,
                    params: {
                        dateFrom: params.dateFrom,
                        dateTo: params.dateTo,
                        stores: params.stores,
                        producers: params.producers,
                        segments: params.segments,
                    },
                    method: "GET",
                }
            },
            transformResponse: (response: {
                data: IUndersupplyReportInfoApi[]
            }) => {
                const data: UndersupplyReportResponse[] = response.data.map(
                    (i: IUndersupplyReportInfoApi) =>
                        ({
                            store: i.store,
                            item: i.item,
                            quantityOrdered: i.quantityOrdered,
                            sumOrdered: i.sumOrdered,
                            quantityBrought: i.quantityBrought,
                            sumBrought: i.sumBrought,
                            quantityUnderdelivery: i.quantityUnderdelivery,
                            sumUnderdelivery: i.sumUnderdelivery,
                            segment: i.segment,
                            family: i.family,
                            category: i.category,
                            itemCode: i.itemCode,
                            vendorCode: i.vendorCode,
                            producer: i.producer,
                            orderNumber: i.orderNumber,
                            orderDate: i.orderDate
                                ? dayjs(
                                      i.orderDate,
                                      "YYYY-MM-DDTHH:mm:ss"
                                  ).format(DateFormat.toStringDDDot)
                                : "",
                            receiptDate: i.receiptDate
                                ? dayjs(
                                      i.receiptDate,
                                      "YYYY-MM-DDTHH:mm:ss"
                                  ).format(DateFormat.toStringDDDot)
                                : "",
                            documentDate: i.documentDate,
                            numberTtn: i.numberTtn,
                            city: i.city,
                            format: i.format,
                            promoType: i.promoType,
                            promoPeriodPurchase: i.promoType
                                ? dayjs(
                                      i.promoStartDatePurchase,
                                      "YYYY-MM-DDTHH:mm:ss"
                                  ).format(DateFormat.toStringDDDot) +
                                  "-" +
                                  dayjs(
                                      i.promoEndDatePurchase,
                                      "YYYY-MM-DDTHH:mm:ss"
                                  ).format(DateFormat.toStringDDDot)
                                : "",
                            promoPeriod: i.promoType
                                ? dayjs(
                                      i.promoStartDate,
                                      "YYYY-MM-DDTHH:mm:ss"
                                  ).format(DateFormat.toStringDDDot) +
                                  "-" +
                                  dayjs(
                                      i.promoEndDate,
                                      "YYYY-MM-DDTHH:mm:ss"
                                  ).format(DateFormat.toStringDDDot)
                                : "",
                            providerUnderdeliveryQuantity:
                                i.providerUnderdeliveryQuantity,
                            providerUnderdeliverySum:
                                i.providerUnderdeliverySum,
                            customerUnderdeliveryQuantity:
                                i.customerUnderdeliveryQuantity,
                            customerUnderdeliverySum:
                                i.customerUnderdeliverySum,

                            serviceLevelQuantity: i.serviceLevelQuantity,
                            serviceLevelSum: i.serviceLevelSum,

                            managerSolution: i.managerSolution, // решение менеджера (поле добавить)
                            // reasonUnderdelivery: i.reasonUnderdelivery, // причина менеджера (reasonUnderdelivery переименовать на managerReasonUnderdelivery)
                            managerReasonUnderdelivery:
                                i.managerReasonUnderdelivery, // причина менеджера
                            managerComment: i.managerComment, // коммент менеджера

                            supplierSolution: i.supplierSolution, // решение поставшика(поле добавить)
                            supplierReasonUnderdelivery:
                                i.supplierReasonUnderdelivery, // причина поставщика (поле добавить)
                            supplierComment: i.supplierComment, // коммент поставщика (поле добавить)`
                        }) as UndersupplyReportResponse
                )
                return data
            },
        }),
        getReasonsUndersupply: builder.query<ReasonsResponse, void>({
            query: () => `/undersupply/reason/all`,
        }),
        // getAccessToken: builder.query<AuthResponse, string>({
        //   query: (code) => {
        //     return {
        //       url: "github/access_token",
        //       method: "POST",
        //       body: { code },
        //     };
        //   },
        // }),
    }),
})
export const {
    // useLazyExcelDownloadQuery,
    useLazyExcelUploadQuery,
    useLazyGetBatchParametersQuery,
} = undersupplyApi

const data = {
    managerSolution: "", // решение менеджера (поле добавить)
    reasonUnderdelivery: "", // причина менеджера (переименовать на managerReasonUnderdelivery)
    managerComment: "", // коммент менеджера

    supplierSolution: "", // решение поставшика(поле добавить)
    supplierReasonUnderdelivery: "", // причина поставщика (поле добавить)
    supplierComment: "", // коммент поставщика (поле добавить)`
}
