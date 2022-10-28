import { apiSlice } from "api/apiSlice";
import { IValueResponse } from "api/types";
import { IBannerResponse, IDocumentResponse } from "./types";

export const commonApi = apiSlice.injectEndpoints({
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
