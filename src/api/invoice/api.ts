/* eslint-disable */

import { apiSlice } from "api/apiSlice"
import { ICommonResponse, IExcelResponse } from "api/types"
import { downloadBlobFile } from "containers/main/excel"
import { invoicesActions } from "redux/actions/invoices"
import {
    ICheckInvoicesRequest,
    IExcelInvoiceRequest,
    IExcelInvoicesRequest,
    IInvoiceApi,
    IInvoicesApi,
    IInvoicesFiltersRequest,
    IInvoicesFiltersResponse,
    IInvoicesFullResponse,
    IInvoicesInfoResponse,
    IInvoicesRequest,
    IInvoicesResponse,
    IRegisterChangeRequest,
    IRegisterDataApi,
    IRegisterHeaderApi,
    IRegisterResponse,
    IRegisterSaveRequest,
    IRegistersRequest,
    IRegistersResponse,
    IRegistersTable,
} from "./types"
import {
    getInvoicesTable,
    getInvoiceTable,
    getRegistersRowData,
    getRegistersTable,
    getTableRegisterContent,
} from "./util"

// export const INVOICE_API_REDUCER_KEY = "invoiceApi";
export const invoiceApi = apiSlice.injectEndpoints({
    // reducerPath: INVOICE_API_REDUCER_KEY,
    // baseQuery: baseQueryWithReauth,
    // tagTypes: ["Invoices", "Register", "InvoicesFilters"],
    endpoints: (builder) => ({
        getRegistersInfo: builder.query<IInvoicesInfoResponse, string>({
            query: (supplierCode) => `/invoices/statistic/${supplierCode}`,
        }),
        getExcelInvoices: builder.query<IExcelResponse, IExcelInvoicesRequest>({
            query: (params) => {
                return {
                    url: `/invoices/documents/invoices/excel`,
                    method: "GET",
                    params: params,
                }
            },
        }),
        // getExcelInvoice: builder.query<IExcelResponse, string>({
        //   query: (invoiceId) => `/invoices/documents/invoice/excel/${invoiceId}`,
        // }),
        excelInvoiceDownloadBlob: builder.mutation<any, IExcelInvoiceRequest>({
            query: (params) => {
                return {
                    url: `/invoices/documents/invoice/excel/${params.invoiceId}`,
                    responseHandler: async (response: any) =>
                        downloadBlobFile(
                            await response.blob(),
                            `Счет-фактура${params.title}.xlsx`
                        ),
                    cache: "no-cache",
                    method: "GET",
                }
            },
        }),
        getInvoices: builder.query<IInvoicesFullResponse, IInvoicesRequest>({
            query: (params) => {
                return {
                    url: `/invoices/documents/invoices`,
                    method: "GET",
                    params: params,
                }
            },
            providesTags: ["Invoices"],
            transformResponse: (response: { data: IInvoicesApi }) => {
                return {
                    tableContent: getInvoicesTable(response.data),
                    totalPages: response.data.totalCount,
                }
            },
        }),
        getInvoicesFilters: builder.query<
            IInvoicesFiltersResponse,
            IInvoicesFiltersRequest
        >({
            query: (params) => {
                return {
                    url: `/invoices/filters`,
                    method: "GET",
                    params: params,
                }
            },
            providesTags: ["InvoicesFilters"],
            // transformResponse: (response: { data: IInvoicesApi }) => {
            //   return {tableContent: getInvoicesTable(response.data), totalPages: response.data.totalCount};
            // },
        }),
        getInvoice: builder.query<IInvoicesResponse, string>({
            query: (id) => `/invoices/documents/invoices/${id}`,
            transformResponse: (response: { data: IInvoiceApi }) => {
                return getInvoiceTable(response.data)
            },
        }),
        getRegisters: builder.query<IRegistersResponse, IRegistersRequest>({
            query: (params) => {
                return {
                    url: `/invoices/documents/registers`,
                    method: "GET",
                    params: params,
                }
            },
            // providesTags: ["Invoices"],
            transformResponse: (response: { data: IRegisterHeaderApi[] }) => {
                return getRegistersTable(response.data)
            },
        }),

        getRegister: builder.query<IRegisterResponse, string>({
            query: (id) => `/invoices/documents/registers/${id}`,
            // providesTags: ["Register"],
            providesTags: (result, error, arg) => [
                { type: "Register", id: arg },
            ],
            transformResponse: (response: { data: IRegisterDataApi }) => {
                return getTableRegisterContent(response.data)
            },
            // async onQueryStarted(params, { dispatch, queryFulfilled }) {
            //   // `updateQueryData` requires the endpoint name and cache key arguments,
            //   // so it knows which piece of cache state to update
            //   try {
            //     const response = await queryFulfilled;
            //     dispatch(invoicesActions.editRegister(response.data.editable));
            //     if (response.data.editable) {
            //       //если реестр можно редактировать, то загружаем в стейт для редактирования
            //       dispatch(invoicesActions.loadNewRegisterData(response.data.items));
            //     }
            //   } catch {
            //     //   patchResult.undo()
            //   }
            // },
        }),
        saveRegister: builder.mutation<IRegistersTable, IRegisterSaveRequest>({
            query: (body) => {
                return {
                    url: "/invoices/documents/registers",
                    method: "POST",
                    body: body,
                }
            },
            invalidatesTags: (result, error, arg) => [
                "Invoices",
                "InvoicesFilters",
                { type: "Register", id: result?.id },
            ],
            // invalidatesTags: (result, error, arg) => [{ type: 'Post', id: arg. }],
            transformResponse: (response: { data: IRegisterHeaderApi }) => {
                return getRegistersRowData(response.data)
            },
        }),
        changeRegister: builder.mutation<
            IRegistersTable,
            IRegisterChangeRequest
        >({
            query: (params) => {
                return {
                    url: `/invoices/documents/registers/${params.id}`,
                    method: "PUT",
                    body: params.body,
                }
            },
            invalidatesTags: (result, error, arg) => [
                "Invoices",
                "InvoicesFilters",
                { type: "Register", id: result?.id },
            ],
            transformResponse: (response: { data: IRegisterHeaderApi }) => {
                return getRegistersRowData(response.data)
            },
        }),
        addNewRegisterData: builder.mutation<
            ICommonResponse,
            ICheckInvoicesRequest
        >({
            query: (params) => {
                return {
                    url: `/invoices/documents/check/${params.registerId}`,
                    method: "POST",
                    body: params.body,
                }
            },
            async onQueryStarted(params, { dispatch, queryFulfilled }) {
                // `updateQueryData` requires the endpoint name and cache key arguments,
                // so it knows which piece of cache state to update
                try {
                    await queryFulfilled

                    dispatch(invoicesActions.addRegisterItem(params.newData))
                    dispatch(
                        invoicesActions.setSelectedRowKeyRegisterItems(
                            params.newData[params.newData.length - 1].invoiceId
                        )
                    )
                    dispatch(
                        invoicesActions.setSelectedRowInvoiceRegisterItem([])
                    )
                    dispatch(
                        invoicesActions.setSelectedRowKeyInvoicesForRegisterData(
                            []
                        )
                    )
                } catch {
                    //   patchResult.undo()
                }
            },
        }),
    }),
})
