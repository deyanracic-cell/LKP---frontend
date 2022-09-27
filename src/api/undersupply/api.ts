import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "services";
import { ExcelDownloadResponse, ExcelDownloadRequest, ExcelUploadRequest, ExcelUploadResponse } from "./types";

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
          method: "GET"
        };
      },
    }),
    excelUpload: builder.query<ExcelUploadResponse, ExcelUploadRequest>({
      query: (body) => {
        return {
          url: `/undersupply/excel/upload`,
          method: "POST",
          body: body
        };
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
