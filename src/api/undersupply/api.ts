import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { CommonResponse } from "api/types";
import { uuidv4 } from "modules/undersupply";
import { baseQueryWithReauth } from "services";
import { PenaltyRegistrySupplierTableContentApiType } from "types";
import {
  ExcelDownloadResponse,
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
  // PenaltyRegistryResponse,
} from "./types";

export const UNDERSUPPLY_API_REDUCER_KEY = "undersupplyApi";
export const undersupplyApi = createApi({
  reducerPath: UNDERSUPPLY_API_REDUCER_KEY,
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    excelDownload: builder.query<ExcelDownloadResponse, ExcelDownloadRequest>({
      query: (params) => {
        return {
          url: `/undersupply/excel/supplier/${params.orderStatus}/${params.supplierCode}/${params.storeCode}/${params.itemCode}/${params.orderNumber}/${params.orderDate}`,
          //   params: {'test': 'test'},
          method: "GET",
        };
      },
    }),
    excelUpload: builder.query<ExcelUploadResponse, ExcelUploadRequest>({
      query: (body) => {
        return {
          url: `/undersupply/excel/upload`,
          method: "POST",
          body: body,
        };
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
      CommonResponse,
      ChangeOrderStatusRequest
    >({
      query: (body) => {
        return {
          url: `/undersupply/order/status`,
          method: "POST",
          body: body,
        };
      },
    }),
    getPenaltyInfo: builder.query<PenaltyInfoResponse, PenaltyInfoRequest>({
      query: (params) =>
        `/undersupply/penalty/information/supplier/${params.supplierCode}/`,
    }),
    getPenaltyRegistry: builder.query<
      PenaltyRegistryResponse[],
      PenaltyRegistryRequest
    >({
      query: (params) =>
        `/undersupply/penalty/registry/supplier/${params.supplierCode}/${params.periodStart}/${params.periodEnd}/`,
      transformResponse: (response: {
        data: PenaltyRegistrySupplierTableContentApiType[];
      }) => {
        const data: PenaltyRegistryResponse[] =
          response.data.map(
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
            })
          );
        return data;
      },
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
});
export const {
  useLazyExcelDownloadQuery,
  useLazyExcelUploadQuery,
  useLazyGetBatchParametersQuery,
} = undersupplyApi;
