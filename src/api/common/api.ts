/* eslint-disable */

import { apiSlice } from 'api/apiSlice';
import { IValueResponse } from 'api/types';
import {
    IBannerResponse,
    IDocumentResponse,
    ITutorialsResponse,
    IWaresGroupsComm,
    IWaresGroupsCommResponse,
} from './types';
import { getWaresGroupData } from './util';

export const commonApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getBanners: builder.query<IBannerResponse, void>({
            query: () => `/banners`,
        }),
        getDocuments: builder.query<IDocumentResponse, string>({
            query: (codeDocument) => `/documents/${codeDocument}`,
        }),
        getSegments: builder.query<IValueResponse, void>({
            query: () => `/comm/core/segments`,
        }),
        getWaresGroupsComm: builder.query<IWaresGroupsCommResponse, void>({
            query: () => `/comm/core/wares_groups`,
            transformResponse: (response: { data: IWaresGroupsComm[] }) => {
                return getWaresGroupData(response.data);
            },
        }),
        getTutorials: builder.query<ITutorialsResponse, void>({
            query: () => `/tutorials`,
        }),
    }),
});
