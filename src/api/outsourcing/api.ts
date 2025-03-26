/* eslint-disable */

import { apiSlice } from "api/apiSlice"
import {
    IOutsourcingApplicationsRequest,
    IOutsourcingApplicationsResponse,
    IOutsourcingEmployeesRequest,
    IOutsourcingEmployeesResponse,
    IOutsourcingEmployeeAddRequest,
    IOutsourcingEmployeesApiResponse,
    IExcelUploadOutsourcingEmployeesRequest,
    IOutsourcingEmployeeDeleteRequest,
    IOutsourcingPretensionsRequest,
    IOutsourcingPretensionsResponse,
    IOutsourcingPretensionsTableApi,
    IOutsourcingPretensionAddRequest,
    IOutsourcingSelectionEmployeesRequest,
    IOutsourcingSelectionEmployeesResponse,
    IAttachmentPostRequest,
    IAttachmentDeleteRequest,
    IOutsourcingInfoResponse,
    IOutsourcingApplicationAddRowRequest,
    IOutsourcingApplicationDayEmployeesRequest,
    IOutsourcingApplicationDayEmployeesResponse,
    IOutsourcingApplicationDayEmployeesApi,
    IOutsourcingAddDayEmployeeTableRow,
    IOutsourcingApplicationAddDayRequest,
    IOutsourcingApplicationsApiResponse,
    IOutsourcingSelectionEmployeesApi,
    IOutsourcingPretensionInfoApi,
    IOutsourcingPretensionInfoResponse,
    IOutsourcingSheetCompletedRequest,
    IOutsourcingSheetCompletedResponse,
    IOutsourcingWorkTypesResponse,
    IOutsourcingPlanFactResponse,
    IOutsourcingPlanFactRequest,
    IOutsourcingEmployeeUpdateRequest,
    IOutsourcingSheetWorkRaitingRequest,
    IOutsourcingWorkRaitingResponse,
    IOutsourcingApplicationSendCompletedRequest,
    IOutsourcingApplicationSendCompletedResponse,
} from "./types"
import {
    getPretensionInfoContent,
    getTableApplicationsContent,
    getTableEmployeesContent,
    getTablePretensionsContent,
    getTableSelectionEmployeesContent,
    getWorkTypes,
    updateApplications,
    updateEmployees,
    updatePretensions,
} from "./util"
import { IAttachmentsResponse, ICommonResponse, IIdResponse } from "api/types"
import { downloadBlobFile } from "containers/main/excel"
import { IOutsourcingTypeWorks } from "types"

export const outsourcingApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getOutsourcingInfo: builder.query<IOutsourcingInfoResponse, string>({
            query: (supplierCode) => `/outsourcing/statistic/${supplierCode}`,
        }),
        getWorkTypes: builder.query<IOutsourcingTypeWorks[], void>({
            query: () => `/outsourcing/work_type`,
            transformResponse: (response: IOutsourcingWorkTypesResponse) => {
                return getWorkTypes(response)
            },
        }),
        getOtsourcingApplications: builder.query<
            IOutsourcingApplicationsResponse,
            IOutsourcingApplicationsRequest
        >({
            query: (params) => {
                //@ts-ignore
                // const dateUTC = dayjs.utc(params.dateFrom,DateFormat.toStringDDDot).toISOString();
                // var dateFrom = dayjs(
                //   params.dateFrom,
                //   DateFormat.toStringDDDot
                // ).format();
                // var dateTo = dayjs(params.dateTo, DateFormat.toStringDDDot).format();

                return `/outsourcing/applications/${params.supplierCode}/${params.dateFrom}/${params.dateTo}/${params.stores}`
            },
            transformResponse: (
                response: IOutsourcingApplicationsApiResponse
            ) => {
                return getTableApplicationsContent(response)
            },
        }),

        // endpoint для обновления сотрудника
        updateOtsourcingEmployee: builder.mutation<
            IOutsourcingEmployeesResponse,
            IOutsourcingEmployeeUpdateRequest
        >({
            query: (body) => {
                return {
                    url: `/outsourcing/employees/${body.employeeGuid}`,
                    method: "PATCH",
                    params: {
                        supplierId: body.supplierCode,
                    },
                    body: {
                        employeeGuid: body.employeeGuid,
                        inn: body.inn,
                        name: body.name,
                        firstname: body.firstname,
                        surname: body.surname,
                        patronymic: body.patronymic,
                        passportSeries: body.passportSeries,
                        passportNumber: body.passportNumber,
                        address: body.address,
                        fileData: body.fileData,
                        birthdate: body.birthdate,
                        phone: body.phone,
                        city: body.cityGuid,
                        date: body.date,
                        guidUnreliable: body.guidUnreliable,
                        oldSurname: body.oldSurname,
                        passportIssueDate: body.passportIssueDate,
                        checkID: body.checkID,
                        editMoreColumns: body.editMoreColumns,
                    },
                }
            },

            transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
                return getTableEmployeesContent(response)
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                try {
                    const response = await queryFulfilled
                    updateEmployees(
                        params.supplierCode,
                        params.stores,
                        response.data,
                        dispatch
                    )
                } catch {}
            },
        }),

        addOtsourcingApplicationRow: builder.mutation<
            IOutsourcingApplicationsResponse,
            IOutsourcingApplicationAddRowRequest
        >({
            query: (body) => {
                return {
                    url: `/outsourcing/applications/${body.supplierCode}/${body.dateFrom}/${body.dateTo}`,
                    method: "POST",
                    body: {
                        employees: body.employees,
                        direction: body.direction,
                        typeWork: body.typeWork,
                        guidStringTask: body.guidStringTask,
                        store: body.store,
                    },
                }
            },

            transformResponse: (
                response: IOutsourcingApplicationsApiResponse
            ) => {
                return getTableApplicationsContent(response)
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                try {
                    const response = await queryFulfilled
                    updateApplications(
                        params.supplierCode,
                        params.stores,
                        params.dateFrom,
                        params.dateTo,
                        response.data,
                        dispatch
                    )
                } catch {}
            },
        }),
        sendCompletedWork: builder.mutation<
            IOutsourcingApplicationSendCompletedResponse,
            IOutsourcingApplicationSendCompletedRequest
        >({
            query: (body) => {
                return {
                    url: `/outsourcing/applications/complete_work/${body.supplierCode}`,
                    method: "POST",
                    body: {
                        userLogin: body.email,
                        store: body.stores,
                        dateFrom: body.dateFrom,
                        dateTo: body.dateTo,
                    },
                }
            },
        }),
        addOtsourcingApplicationDay: builder.mutation<
            IOutsourcingApplicationsResponse,
            IOutsourcingApplicationAddDayRequest
        >({
            query: (body) => {
                return {
                    url: `/outsourcing/applications/day/${body.supplierCode}/${body.dateFrom}/${body.dateTo}`,
                    method: "POST",
                    body: {
                        employees: body.employees,
                        direction: body.direction,
                        typeWork: body.typeWork,
                        store: body.store,
                        guidStringTask: body.guidStringTask,
                        date: body.date,
                    },
                }
            },

            transformResponse: (
                response: IOutsourcingApplicationsApiResponse
            ) => {
                return getTableApplicationsContent(response)
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                try {
                    const response = await queryFulfilled
                    updateApplications(
                        params.supplierCode,
                        params.stores,
                        params.dateFrom,
                        params.dateTo,
                        response.data,
                        dispatch
                    )
                } catch {}
            },
        }),

        getOtsourcingApplicationDayEmployees: builder.query<
            IOutsourcingApplicationDayEmployeesResponse,
            IOutsourcingApplicationDayEmployeesRequest
        >({
            query: (params) =>
                // `/outsourcing/application/employees/${params.supplierCode}/${params.date}/${params.store}/${params.direction}/${params.typeWork}/${params.guidTask}`,
                `/outsourcing/application/employees/${params.supplierCode}/${params.timeStart}/${params.timeEnd}/${params.store}/${params.direction}/${params.typeWork}/${params.guidTask}/${params.gender}`,

            transformResponse: (
                response: IOutsourcingApplicationDayEmployeesApi
            ) => {
                return {
                    resultCode: response.resultCode,
                    messages: response.messages,
                    data: response.data.map(
                        (d, i) =>
                            ({
                                key: i,
                                employeeGuid: d.employee.id,
                                timeStart: d.timeStart,
                                timeEnd: d.timeEnd,
                                guidStringTask: d.guidStringTask,
                                comment: d.comment || "",
                            }) as IOutsourcingAddDayEmployeeTableRow
                    ),
                }
            },
        }),

        getOtsourcingEmployees: builder.query<
            IOutsourcingEmployeesResponse,
            IOutsourcingEmployeesRequest
        >({
            query: (params) => {
                return {
                    url: "/outsourcing/employees",
                    method: "GET",
                    params: {
                        supplierId: params.supplierCode,
                        ...(params.stores &&
                            params.stores !== "None" && {
                                stores: params.stores,
                            }),
                        returnFiles: params.returnFiles,
                        employeeGuid: params.employeeGuid
                            ? params.employeeGuid
                            : "",
                    },
                }
            },
            transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
                return getTableEmployeesContent(response)
            },
        }),

        addOtsourcingEmployee: builder.mutation<
            IOutsourcingEmployeesResponse,
            IOutsourcingEmployeeAddRequest
        >({
            query: (body) => {
                return {
                    url: "/outsourcing/employees",
                    method: "POST",
                    params: {
                        supplierId: body.supplierCode,
                    },
                    body: {
                        employeeGuid: "",
                        inn: body.inn,
                        name: `${body.surname} ${body.firstname} ${body.patronymic}`,
                        firstname: body.firstname,
                        surname: body.surname,
                        patronymic: body.patronymic,
                        passportSeries: body.passportSeries,
                        passportNumber: body.passportNumber,
                        address: body.address,
                        fileData: body.fileData,
                        birthdate: body.birthdate,
                        phone: body.phone,
                        city: body.cityGuid,
                        date: body.date,
                        guidUnreliable: body.guidUnreliable,
                        oldSurname: body.oldSurname,
                        passportIssueDate: body.passportIssueDate,
                        checkID: "",
                    },
                }
            },

            transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
                return getTableEmployeesContent(response)
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                try {
                    const response = await queryFulfilled
                    updateEmployees(
                        params.supplierCode,
                        params.stores,
                        response.data,
                        dispatch
                    )
                } catch {}
            },
        }),

        downloadTemplateEmployees: builder.mutation<any, any>({
            query: () => {
                return {
                    url: `outsourcing/employees/excel/upload`,
                    responseHandler: async (response: any) =>
                        downloadBlobFile(
                            await response.blob(),
                            `Сотрудники.xlsx`
                        ),
                    // cache: "no-cache",
                    method: "GET",
                }
            },
        }),

        postFileEmployees: builder.mutation<
            IOutsourcingEmployeesResponse,
            IExcelUploadOutsourcingEmployeesRequest
        >({
            query: (body) => {
                return {
                    url: `/outsourcing/employees/excel/upload/${body.supplierCode}`,
                    method: "POST",
                    body: { data: body.data },
                }
            },
            transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
                return getTableEmployeesContent(response)
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                try {
                    const response = await queryFulfilled
                    updateEmployees(
                        params.supplierCode,
                        params.stores,
                        response.data,
                        dispatch
                    )
                } catch {}
            },
        }),

        deleteOtsourcingEmployee: builder.mutation<
            ICommonResponse,
            IOutsourcingEmployeeDeleteRequest
        >({
            query: (body) => {
                return {
                    url: `/outsourcing/employees/${body.employeeGuid}`,
                    method: "DELETE",
                    params: {
                        supplierId: body.supplierCode,
                    },
                }
            },
            // transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
            //   return getTableEmployeesContent(response);
            // },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                try {
                    const response = await queryFulfilled
                    if (response.data.resultCode === 0) {
                        dispatch(
                            outsourcingApi.util.updateQueryData(
                                "getOtsourcingEmployees",
                                {
                                    supplierCode: params.supplierCode,
                                    stores: params.stores,
                                    returnFiles: false,
                                },
                                (draft) => {
                                    draft.data.tableContent =
                                        draft.data.tableContent.filter(
                                            (i) =>
                                                i.employeeGuid !==
                                                params.employeeGuid
                                        )
                                }
                            )
                        )
                    }
                } catch {}
            },
        }),

        getOtsourcingPretensions: builder.query<
            IOutsourcingPretensionsResponse,
            IOutsourcingPretensionsRequest
        >({
            query: (params) =>
                `/outsourcing/pretensions/${params.supplierCode}/${params.dateFrom}/${params.dateTo}/${params.stores}`,
            transformResponse: (response: IOutsourcingPretensionsTableApi) => {
                return getTablePretensionsContent(response)
            },
        }),
        getOtsourcingPretensionInfo: builder.query<
            IOutsourcingPretensionInfoResponse,
            string
        >({
            query: (pretensionId) => `/outsourcing/pretension/${pretensionId}`,
            transformResponse: (response: IOutsourcingPretensionInfoApi) => {
                return getPretensionInfoContent(response)
            },
        }),

        addOtsourcingPretension: builder.mutation<
            IOutsourcingPretensionsResponse,
            IOutsourcingPretensionAddRequest
        >({
            query: (body) => {
                return {
                    url: `/outsourcing/pretensions/${body.supplierCode}`,
                    method: "POST",
                    body: body.data,
                }
            },

            transformResponse: (response: IOutsourcingPretensionsTableApi) => {
                return getTablePretensionsContent(response)
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                try {
                    const response = await queryFulfilled
                    updatePretensions(
                        params.supplierCode,
                        params.stores,
                        params.dateFrom,
                        params.dateTo,
                        response.data,
                        dispatch
                    )
                } catch {}
            },
        }),

        getSelectionEmployees: builder.query<
            IOutsourcingSelectionEmployeesResponse,
            IOutsourcingSelectionEmployeesRequest
        >({
            query: (params) =>
                `/outsourcing/employees/work_time/${params.supplierCode}/${params.dateFrom}/${params.dateTo}/${params.store}`,
            transformResponse: (
                response: IOutsourcingSelectionEmployeesApi
            ) => {
                return getTableSelectionEmployeesContent(response)
            },
        }),

        getAttachments: builder.query<IAttachmentsResponse, string>({
            query: (applicationId) =>
                `/outsourcing/pretension/${applicationId}/attachments`,
        }),

        delAttachment: builder.mutation<IIdResponse, IAttachmentDeleteRequest>({
            query: (params) => {
                return {
                    url: `/outsourcing/pretension/${params.applicationId}/attachments/${params.fileId}`,
                    method: "DELETE",
                    // body: { id: params.fileId },
                }
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                // `updateQueryData` requires the endpoint name and cache key arguments,
                // so it knows which piece of cache state to update
                try {
                    const response = await queryFulfilled

                    if (response.data.resultCode === 0) {
                        dispatch(
                            outsourcingApi.util.updateQueryData(
                                "getAttachments",
                                params.applicationId,
                                (draft) => {
                                    // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                                    draft.data = draft.data.filter(
                                        (i) => i.id !== params.fileId
                                    )
                                }
                            )
                        )
                    }
                } catch {}
            },
        }),

        postAttachment: builder.mutation<
            IAttachmentsResponse,
            IAttachmentPostRequest
        >({
            query: (params) => {
                return {
                    url: `/outsourcing/pretension/${params.applicationId}/attachments`,
                    method: "POST",
                    body: {
                        name: params.name,
                        extension: params.extension,
                        data: params.data,
                        userUuid: params.userUuid,
                    },
                }
            },

            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                // `updateQueryData` requires the endpoint name and cache key arguments,
                // so it knows which piece of cache state to update
                try {
                    const response = await queryFulfilled

                    if (response.data.resultCode === 0) {
                        dispatch(
                            outsourcingApi.util.updateQueryData(
                                "getAttachments",
                                params.applicationId,
                                (draft) => {
                                    // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                                    draft.data = draft.data.concat(
                                        response.data.data[0]
                                    )
                                }
                            )
                        )
                    }
                } catch {}
            },
        }),

        getSheetCompletedReport: builder.mutation<
            IOutsourcingSheetCompletedResponse,
            IOutsourcingSheetCompletedRequest
        >({
            query: (params) => {
                return {
                    url: `/outsourcing/report/sheet_completed`,
                    method: "POST",
                    body: {
                        supplierId: params.supplierCode,
                        separate: params.separate,
                        dateFrom: params.dateFrom,
                        dateTo: params.dateTo,
                        stores: params.stores,
                        typeWorks: params.typeWorks,
                        employees: params.employees,
                    },
                }
            },
        }),
        getSheetWorkRaitingReport: builder.mutation<
            IOutsourcingWorkRaitingResponse,
            IOutsourcingSheetWorkRaitingRequest
        >({
            query: (params) => {
                return {
                    url: `/outsourcing/report/quality`,
                    method: "POST",
                    body: {
                        supplierId: params.supplierCode,
                        dateFrom: params.dateFrom,
                        dateTo: params.dateTo,
                        stores: params.stores,
                        typeWorks: params.typeWorks,
                        employees: params.employees,
                    },
                }
            },
        }),
        getPlanFactReport: builder.mutation<
            IOutsourcingPlanFactResponse,
            IOutsourcingPlanFactRequest
        >({
            query: (params) => {
                return {
                    url: `/outsourcing/report/plan_fact_divergence`,
                    method: "POST",
                    body: {
                        supplierId: params.supplierCode,
                        dateFrom: params.dateFrom,
                        dateTo: params.dateTo,
                        stores: params.stores,
                        typeWorks: params.typeWorks,
                        cities: params.cities,
                        directions: params.directions,
                    },
                }
            },
        }),
    }),
})
