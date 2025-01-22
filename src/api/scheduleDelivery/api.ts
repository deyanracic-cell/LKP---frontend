/* eslint-disable */

import { apiSlice } from "api/apiSlice"
import { ICommonResponse, IExcelResponse, IValueResponse } from "api/types"
import dayjs from "dayjs"
import scrollIntoView from "scroll-into-view"
import { DateFormat, DateType, IPeriod } from "types"
import {
    IApplicationPreviewRequest,
    IApplicationsInfoResponse,
    IExcelConditionsRequest,
    IExcelScheduleRequest,
    IScheduleCommonRequest,
    IScheduleCommonResponse,
    IScheduleConditionRequest,
    IScheduleConditionResponse,
    IScheduleTableConditionsContentApi,
    IScheduleTableContentApi,
    ISendApplicationRequest,
    IDataIdResponse,
    ICancelScheduleRequest,
    IEditSettingsRequest,
    ISettingsResponse,
    IApplicationInfoResponse,
    IScheduleApplicationInfoApi,
    ISetApprovalRequest,
    IApplicationsRequest,
    IApplicationsResponse,
    IScheduleTableApplicationContentApi,
    IApplicationDeleteRequest,
    IApplicationRequest,
    IApplicationEditDataResponse,
    IPossibleOptionsResponse,
    IApplicationAddRequest,
    IScheduleDeliveryCommApi,
} from "./types"
import {
    getConditionsTable,
    getContentInfoModal,
    getTableApplicationsContent,
} from "./util"

export const scheduleDeliveryApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getApplicationsInfo: builder.query<IApplicationsInfoResponse, string>({
            query: (supplierCode) =>
                `/schedule_delivery/applications/statistics/supplier/${supplierCode}`,
        }),
        getExcelSchedule: builder.query<IExcelResponse, IExcelScheduleRequest>({
            query: (params) =>
                `/schedule_delivery/excel/comm/${params.supplierCode}/${params.dateFrom}/${params.dateTo}/${params.stores}`,
        }),
        getExcelConditions: builder.query<
            IExcelResponse,
            IExcelConditionsRequest
        >({
            query: (params) =>
                `/schedule_delivery/excel/conditions/${params.login}/${params.supplierCode}/${params.stores}`,
        }),
        getSheduleCommon: builder.query<
            IScheduleCommonResponse,
            IScheduleCommonRequest
        >({
            query: (params) =>
                `/schedule_delivery/comm/${params.supplierCode}/${params.dateFrom}/${params.dateTo}/${params.stores}`,
            transformResponse: (response: {
                data: IScheduleTableContentApi[]
            }) => {
                const tableContent: any[] = []
                response.data.forEach((element: IScheduleTableContentApi) => {
                    //@ts-ignore
                    let obj = {
                        key: element.id,
                        store: element.value,
                    }
                    element.scheduleDelivery.forEach(
                        (d: IScheduleDeliveryCommApi) => {
                            //@ts-ignore
                            obj[d.date] = d
                        }
                    )
                    // element.temporaryScheduleDelivery?.forEach((d: IScheduleDeliveryCommApi) => {
                    //   //@ts-ignore
                    //   obj[d.date] = Object.assign(d.date in obj ? obj[d.date] : {date: d.date}, {propsDataTemporary: d.propsData});
                    // });
                    tableContent.push(obj)
                })
                return { data: tableContent }
            },
        }),
        getSheduleCondition: builder.query<
            IScheduleConditionResponse,
            IScheduleConditionRequest
        >({
            query: (params) =>
                `/schedule_delivery/conditions/${params.login}/${params.supplierCode}/${params.stores}/${params.temporaryOrRegular}`,
            transformResponse: (response: {
                data: IScheduleTableConditionsContentApi[]
            }) => {
                return getConditionsTable(response.data)
            },
        }),
        getSending: builder.query<IValueResponse, string>({
            query: (supplierCode) =>
                `/schedule_delivery/available_sending/${supplierCode}`,
        }),
        getApplicationPreview: builder.query<
            IScheduleConditionResponse,
            IApplicationPreviewRequest
        >({
            query: (params) => {
                return {
                    url: `/schedule_delivery/application/preview`,
                    method: "POST",
                    body: params,
                }
            },
            transformResponse: (response: {
                data: IScheduleTableConditionsContentApi[]
            }) => {
                return getConditionsTable(response.data)
            },
        }),
        sendApplication: builder.mutation<
            IDataIdResponse,
            ISendApplicationRequest
        >({
            query: (body) => {
                return {
                    url: `/schedule_delivery/application_send`,
                    method: "POST",
                    body: body,
                }
            },
        }),
        cancelScheduleAppliction: builder.mutation<
            IDataIdResponse,
            ICancelScheduleRequest
        >({
            query: (body) => {
                return {
                    url: `/schedule_delivery/applications/conditions/delete`,
                    method: "POST",
                    body: body,
                }
            },
        }),
        getSettings: builder.query<ISettingsResponse, string | null>({
            query: (login) => `/schedule_delivery/settings/${login}`,
            providesTags: ["Settings"],
        }),
        editSettings: builder.mutation<ICommonResponse, IEditSettingsRequest>({
            query: (body) => {
                return {
                    url: `/schedule_delivery/settings/${body.login}`,
                    method: "PUT",
                    body: {
                        crashByRegion: body.crashByRegion,
                        crashByCity: body.crashByCity,
                    },
                }
            },
            invalidatesTags: ["Settings"],
        }),
        getApplicationAuthor: builder.query<IValueResponse, string>({
            query: (supplierCode) =>
                `/schedule_delivery/application_from/${supplierCode}`,
        }),
        getApplicationStatuses: builder.query<IValueResponse, void>({
            query: () => `/schedule_delivery/application_status`,
        }),
        getApplicationInfo: builder.query<IApplicationInfoResponse[], string>({
            query: (sdApplicationId) =>
                `/schedule_delivery/application/${sdApplicationId}`,
            transformResponse: (response: {
                data: IScheduleApplicationInfoApi
            }) => {
                return getContentInfoModal(response.data)
            },
        }),
        setApprovalApplication: builder.mutation<
            IDataIdResponse,
            ISetApprovalRequest
        >({
            query: (body) => {
                return {
                    url: `/schedule_delivery/application_change_approval`,
                    method: "POST",
                    body: body,
                }
            },
            //   invalidatesTags: ["Settings"],
        }),
        getApplications: builder.query<
            IApplicationsResponse[],
            IApplicationsRequest
        >({
            query: (params) =>
                `/schedule_delivery/applications/${params.supplierCode}/${params.userUuid}/${params.dateFrom}/${params.dateTo}/${params.stores}/${params.status}/${params.from}`,
            transformResponse: (response: {
                data: IScheduleTableApplicationContentApi[]
            }) => {
                return getTableApplicationsContent(response.data)
            },
        }),
        updateApplication: builder.mutation<
            IApplicationsResponse[],
            IApplicationRequest
        >({
            query: (params) =>
                `/schedule_delivery/application_info/${params.queryApplications.supplierCode}/${params.queryApplications.userUuid}/${params.sdApplicationId}`,
            transformResponse: (response: {
                data: IScheduleTableApplicationContentApi[]
            }) => {
                return getTableApplicationsContent(response.data)
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                // `updateQueryData` requires the endpoint name and cache key arguments,
                // so it knows which piece of cache state to update
                try {
                    const response = await queryFulfilled
                    //   const patchResult =
                    if (response.data.length) {
                        const newData = response.data[0]
                        dispatch(
                            scheduleDeliveryApi.util.updateQueryData(
                                "getApplications",
                                params.queryApplications,
                                (draft) => {
                                    // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                                    const index = draft.findIndex(
                                        (application) =>
                                            application.sdApplicationId ===
                                            params.sdApplicationId
                                    )
                                    let scrollElement, top
                                    if (index > -1) {
                                        draft[index] = Object.assign(
                                            {},
                                            newData
                                        )
                                        scrollElement = document
                                            .getElementById("application-table")
                                            ?.querySelectorAll(
                                                "[data-row-key='" +
                                                    newData.key +
                                                    "']"
                                            )[0]
                                        top = 0.5
                                    } else {
                                        draft.push(newData)
                                        scrollElement =
                                            document.getElementById(
                                                "application-table"
                                            )
                                        top = 1
                                    }
                                    if (scrollElement) {
                                        //@ts-ignore
                                        scrollIntoView(scrollElement, {
                                            align: {
                                                top: top,
                                            },
                                        })
                                    }
                                }
                            )
                        )
                        //   dispatch(scheduleDeliveryActions.setSdApplicationIdUpdateTbl(""));
                    }
                } catch {
                    //   patchResult.undo()
                }
            },
        }),
        getApplicationEditData: builder.query<
            IApplicationEditDataResponse,
            string
        >({
            query: (supplierCode) =>
                `/schedule_delivery/application/${supplierCode}`,
        }),
        deleteApplication: builder.mutation<
            IDataIdResponse,
            IApplicationDeleteRequest
        >({
            query: (body) => {
                return {
                    url: `/schedule_delivery/application_delete`,
                    method: "DELETE",
                    body: body,
                }
            },
            async onQueryStarted(body, { dispatch, queryFulfilled }) {
                // `updateQueryData` requires the endpoint name and cache key arguments,
                // so it knows which piece of cache state to update
                try {
                    await queryFulfilled
                    //   const patchResult =
                    dispatch(
                        scheduleDeliveryApi.util.updateQueryData(
                            "getApplications",
                            body.queryApplications,
                            (draft) => {
                                // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                                const index = draft.findIndex(
                                    (application) =>
                                        application.sdApplicationId ===
                                        body.sdApplicationId
                                )
                                if (index > -1) {
                                    draft.splice(index, 1)
                                }
                            }
                        )
                    )
                } catch {
                    //   patchResult.undo()
                }
            },
            //   invalidatesTags: ["Settings"],
        }),
        getPossibleOptions: builder.query<IPossibleOptionsResponse, string>({
            query: (supplierCode) =>
                `/schedule_delivery/possible_options/${supplierCode}`,
        }),
        addApplication: builder.mutation<
            IDataIdResponse,
            IApplicationAddRequest
        >({
            query: (body) => {
                return {
                    url: `/schedule_delivery/application_add`,
                    method: "POST",
                    body: body,
                }
            },
        }),
        getTemporaryPeriod: builder.query<IPeriod | undefined, void>({
            query: (params) => `/schedule_delivery/temporary_period`,
            transformResponse: (response: {
                data: { dateFrom: string; dateTo: string }
            }) => {
                let object: IPeriod | undefined = undefined
                if (response.data?.dateFrom) {
                    const dayjsDateFrom = dayjs(
                        response.data.dateFrom,
                        DateFormat.toStringYYY
                    )
                    const dayjsDateTo = dayjs(
                        response.data.dateTo,
                        DateFormat.toStringYYY
                    )
                    if (dayjsDateTo > dayjs().startOf("day")) {
                        object = {
                            startDate: {
                                dayjs: dayjsDateFrom,
                                dateString: dayjsDateFrom.format(
                                    DateFormat.toStringDD
                                ),
                            } as DateType,
                            endDate: {
                                dayjs: dayjsDateTo,
                                dateString: dayjsDateTo.format(
                                    DateFormat.toStringDD
                                ),
                            } as DateType,
                        }
                    }
                }
                return object
            },
        }),
        getProhibitionRegularPeriod: builder.query<IPeriod | undefined, void>({
            query: (params) => `/schedule_delivery/prohibition_period`,
            transformResponse: (response: {
                data: { dateFrom: string; dateTo: string }
            }) => {
                let object: IPeriod | undefined = undefined
                if (response.data?.dateFrom) {
                    const dayjsDateFrom = dayjs(
                        response.data.dateFrom,
                        DateFormat.toStringYYY
                    )
                    const dayjsDateTo = dayjs(
                        response.data.dateTo,
                        DateFormat.toStringYYY
                    )
                    if (dayjsDateTo > dayjs().startOf("day")) {
                        object = {
                            startDate: {
                                dayjs: dayjsDateFrom,
                                dateString: dayjsDateFrom.format(
                                    DateFormat.toStringDD
                                ),
                            } as DateType,
                            endDate: {
                                dayjs: dayjsDateTo,
                                dateString: dayjsDateTo.format(
                                    DateFormat.toStringDD
                                ),
                            } as DateType,
                        }
                    }
                }
                return object
            },
        }),
    }),
})
// export const {
// } = scheduleDeliveryApi;
