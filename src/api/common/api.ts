import { createApi } from "@reduxjs/toolkit/query/react";
import { IValueResponse } from "api/types";
import { baseQueryWithReauth } from "services";
import { IBannerResponse, IDocumentResponse } from "./types";

export const COMMON_API_REDUCER_KEY = "commonApi";
export const commonApi = createApi({
  reducerPath: COMMON_API_REDUCER_KEY,
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getBanners: builder.query<IBannerResponse, void>({
      query: () => `/banners`,
    }),
    getDocuments: builder.query<IDocumentResponse, string>({
      query: (codeDocument) => `/documents/${codeDocument}`,
    }),
    getSegments: builder.query<IValueResponse, void>({
      query: () => `comm/core/segments`,
    }),
  }),
});
