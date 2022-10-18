import { createApi } from "@reduxjs/toolkit/query/react";
import { IExcelResponse, IIdResponse } from "api/types";
import { baseQueryWithReauth } from "services";
import { IValue, StatusApplication } from "types";
import {
  IApplicationsApi,
  IApplications,
  IExcelPriceChangeRequest,
  IApplicationsResponse,
  IWaresGroupsRequest,
  IWaresGroupsApi,
  IWaresGroupsResponse,
  IAttachmentsResponse,
  IApplicationsDeleteRequest,
  IApplicationsPostRequest,
  IDirectionsResponse,
  IApplicationRequest,
  IApplicationResponse,
  IWaresListRequest,
  IWaresListsApi,
  IWaresListResponse,
  IPostApplicationRequest,
  IApplicationsRequest,
  IPutApplicationRequest,
  IReApproveApplicationRequest,
  ICancelFormationApplicationRequest,
  ISendToApproveApplicationRequest,
  IWaresPriceHistoryRequest,
  IHistoryWaresResponse,
  IExcelUploadRequest,
} from "./types";
import {
  deleteApplicationTableData,
  getTableContent,
  getTableWaresListContent,
  getWaresGroupsTable,
  updateApplicationTableData,
} from "./util";
import moment from "moment";

export const PRICE_CHANGE_API_REDUCER_KEY = "priceChangeApi";
export const priceChangeApi = createApi({
  reducerPath: PRICE_CHANGE_API_REDUCER_KEY,
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Invoices", "Register", "InvoicesFilters"],
  endpoints: (builder) => ({
    getExcelWaresGroup: builder.query<IExcelResponse, IExcelPriceChangeRequest>(
      {
        query: (params) =>
          `/price_change/excel/${params.supplierId}/${params.waresGroup}`,
      }
    ),
    getExcelApplication: builder.query<IExcelResponse, string>({
      query: (applicationId) =>
        `/price_change/application/excel/${applicationId}`,
    }),
    getApplications: builder.query<IApplicationsResponse, IApplicationsRequest>(
      {
        query: (params) => {
          return {
            url: `/price_change/applications/${params.supplierId}`,
            method: "GET",
            params: params.applicationId
              ? { applicationId: params.applicationId }
              : {},
          };
        },
        transformResponse: (response: { data: IApplicationsApi[] }) => {
          return {
            tableContent: getTableContent(response.data),
            dataApi: response.data,
          };
        },
      }
    ),
    getApplication: builder.query<IApplicationResponse, IApplicationRequest>({
      query: (params) => {
        return {
          url: `/price_change/application/${params.applicationId}`,
          method: "GET",
          params: {
            activity: params.activity,
            searchedWares: params.searchedWares,
          },
        };
      },
    }),
    getWaresList: builder.query<IWaresListResponse, IWaresListRequest>({
      query: (params) => {
        return {
          url: `/price_change/wares_list/${params.supplierId}/${params.waresGroup}`,
          method: "GET",
          params: {
            activity: params.activity,
            searchedWares: params.searchedWares,
          },
        };
      },
      transformResponse: (response: { data: IWaresListsApi[] }) => {
        return getTableWaresListContent(response.data);
      },
    }),
    getWaresGroups: builder.query<IWaresGroupsResponse[], IWaresGroupsRequest>({
      query: (params) => {
        return {
          url: `/price_change/wares_groups/${params.supplierId}`,
          method: "GET",
          params: { showDisabled: params.showDisabled },
        };
      },
      transformResponse: (response: { data: IWaresGroupsApi[] }) => {
        return getWaresGroupsTable(response.data);
      },
    }),
    getAttachments: builder.query<IAttachmentsResponse, string>({
      query: (applicationId) =>
        `/price_change/application/attachments/${applicationId}`,
    }),
    delAttachment: builder.mutation<IIdResponse, IApplicationsDeleteRequest>({
      query: (params) => {
        return {
          url: `/price_change/application/attachments/${params.applicationId}`,
          method: "DELETE",
          body: { id: params.fileId },
        };
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        // `updateQueryData` requires the endpoint name and cache key arguments,
        // so it knows which piece of cache state to update
        try {
          await queryFulfilled;
          dispatch(
            priceChangeApi.util.updateQueryData(
              "getAttachments",
              params.applicationId,
              (draft) => {
                // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                draft.data = draft.data.filter((i) => i.id !== params.fileId);
              }
            )
          );
        } catch {}
      },
    }),
    postAttachment: builder.mutation<
      IAttachmentsResponse,
      IApplicationsPostRequest
    >({
      query: (params) => {
        return {
          url: `/price_change/application/attachments/${params.applicationId}`,
          method: "POST",
          body: {
            name: params.name,
            extension: params.extension,
            data: params.data,
            userUuid: params.userUuid,
          },
        };
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        // `updateQueryData` requires the endpoint name and cache key arguments,
        // so it knows which piece of cache state to update
        try {
          const response = await queryFulfilled;
          dispatch(
            priceChangeApi.util.updateQueryData(
              "getAttachments",
              params.applicationId,
              (draft) => {
                // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
                draft.data.concat(response.data.data);
              }
            )
          );
        } catch {}
      },
    }),
    getDirections: builder.query<IDirectionsResponse[], void>({
      query: () => `/price_change/directions`,
      transformResponse: (response: { data: IValue[] }) => {
        return (response.data as IValue[]).map((i: IValue) => ({
          label: i.value,
          value: i.id,
        }));
      },
    }),
    postApplication: builder.mutation<
      IApplicationsResponse,
      IPostApplicationRequest
    >({
      query: (params) => {
        return {
          url: `/price_change/application`,
          method: "POST",
          body: params,
        };
      },
      transformResponse: (response: { data: IApplicationsApi[] }) => {
        return {
          tableContent: getTableContent(response.data),
          dataApi: response.data,
        };
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        // `updateQueryData` requires the endpoint name and cache key arguments,
        // so it knows which piece of cache state to update
        try {
          const response = await queryFulfilled;

          updateApplicationTableData(
            params.supplierCode,
            response.data,
            dispatch
          );
          // const { data } = priceChangeApi.endpoints.getApplications.useQuery({
          //   supplierId: params.supplierCode,
          //   applicationId: response.data.data.id,
          // });
          // const t =  waresList?.dataApi
          // dispatch(
          //   priceChangeApi.util.updateQueryData(
          //     "getApplications",
          //     { supplierId: params.supplierCode },
          //     (draft) => {
          //       if (data?.dataApi[0]) {
          //         const content = { ...data?.dataApi[0] };
          //         //НАДО ЛИ КОНТЕНТ ОБНОВЛЯТЬ
          //         content.focus = true;
          //         const index = draft.dataApi.findIndex(
          //           (s) => s.id === content.id
          //         );
          //         if (index > -1) {
          //           draft.dataApi[index] = content;
          //         } else {
          //           draft.dataApi.push(content);
          //         }
          //       }
          //     }
          //   )
          // );
          // const expandedRowKeys: string[] = yield select(getExpandedRowKeysState);
          // if (!expandedRowKeys.includes(content.status.id)){
          //   yield put(priceChangeActions.setExpandedRowKeys([...expandedRowKeys, content.status.id]));
          // }
        } catch {}
      },
    }),
    putApplication: builder.mutation<
      IApplicationsResponse,
      IPutApplicationRequest
    >({
      query: (params) => {
        return {
          url: `/price_change/application/${params.applicationId}`,
          method: "PUT",
          body: params.body,
        };
      },
      transformResponse: (response: { data: IApplicationsApi[] }) => {
        return {
          tableContent: getTableContent(response.data),
          dataApi: response.data,
        };
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        // `updateQueryData` requires the endpoint name and cache key arguments,
        // so it knows which piece of cache state to update
        try {
          const response = await queryFulfilled;

          updateApplicationTableData(
            params.body.supplierCode,
            response.data,
            dispatch
          );
        } catch {}
      },
    }),
    reApproveApplication: builder.mutation<
      IApplicationsResponse,
      IReApproveApplicationRequest
    >({
      query: (params) => {
        return {
          url: `/price_change/application/re_approve`,
          method: "POST",
          body: {
            priceChangeAppId: params.priceChangeAppId,
            userUuid: params.userUuid,
          },
          params: {
            supplierId: params.supplierId,
          },
        };
      },
      transformResponse: (response: { data: IApplicationsApi[] }) => {
        return {
          tableContent: getTableContent(response.data),
          dataApi: response.data,
        };
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        // `updateQueryData` requires the endpoint name and cache key arguments,
        // so it knows which piece of cache state to update
        try {
          const response = await queryFulfilled;
          updateApplicationTableData(
            params.supplierId,
            response.data,
            dispatch
          );
        } catch {}
      },
    }),
    sendToApproveApplication: builder.mutation<
      IApplicationsResponse,
      ISendToApproveApplicationRequest
    >({
      query: (params) => {
        return {
          url: `/price_change/application/send_to_approve`,
          method: "POST",
          body: {
            priceChangeAppId: params.priceChangeAppId,
            userUuid: params.userUuid,
            data: params.data,
          },
        };
      },
      transformResponse: (response: { data: IApplicationsApi[] }) => {
        return {
          tableContent: getTableContent(response.data),
          dataApi: response.data,
        };
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        // `updateQueryData` requires the endpoint name and cache key arguments,
        // so it knows which piece of cache state to update
        try {
          const response = await queryFulfilled;
          updateApplicationTableData(
            params.supplierId,
            response.data,
            dispatch
          );
        } catch {}
      },
    }),
    cancelFormationApplication: builder.mutation<
      IApplicationsResponse,
      ICancelFormationApplicationRequest
    >({
      query: (params) => {
        return {
          url: `/price_change/application/cancel_formation`,
          method: "POST",
          body: {
            priceChangeAppId: params.priceChangeAppId,
            userUuid: params.userUuid,
          },
          params: {
            supplierId: params.supplierId,
          },
        };
      },
      transformResponse: (response: { data: IApplicationsApi[] }) => {
        return {
          tableContent: getTableContent(response.data),
          dataApi: response.data,
        };
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        // `updateQueryData` requires the endpoint name and cache key arguments,
        // so it knows which piece of cache state to update
        try {
          const response = await queryFulfilled;
          //delete old application
          deleteApplicationTableData(
            params.supplierId,
            params.priceChangeAppId,
            StatusApplication.formed,
            dispatch
          );
          updateApplicationTableData(
            params.supplierId,
            response.data,
            dispatch
          );
        } catch {}
      },
    }),
    getWaresPriceHistory: builder.query<
      IHistoryWaresResponse[],
      IWaresPriceHistoryRequest
    >({
      query: (params) =>
        `/price_change/wares/history/${params.supplierId}/${params.wares}/${params.waresGroup}`,
      transformResponse: (response: { data: IHistoryWaresResponse[] }) => {
        return response.data.map((i: IHistoryWaresResponse) => ({
          id: i.id,
          period: i.period
            ? moment(i.period, moment.ISO_8601).format("DD.MM.YYYY")
            : "",
          waresgroupName: i.waresgroupName,
          wares: i.wares,
          region: i.region,
          percent: i.percent,
          price: i.price,
        }));
      },
    }),
    excelUpload: builder.mutation<IWaresListResponse, IExcelUploadRequest>({
      query: (params) => {
        return {
          url: `/price_change/application/excel/upload/${params.supplierId}/${params.waresGroup}`,
          method: "POST",
          params: {
            applicationId: params.applicationId,
          },
          body: { data: params.data },
        };
      },
      transformResponse: (response: { data: IWaresListsApi[] }) => {
        return getTableWaresListContent(response.data);
      },
    }),
  }),
});
