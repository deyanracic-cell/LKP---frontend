import { apiSlice } from 'api/apiSlice';
import { IValueResponse } from 'api/types';

import {
    IBannerResponse,
    IDocumentResponse,
    IPolitics,
    IPoliticsResponse,
    ITutorials,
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
        getTutorials: builder.query<ITutorials[], void>({
            query: () => `/tutorials`,
            transformResponse: (response: ITutorialsResponse) => {
                return response.data || [];
            },
        }),
        getPolitics: builder.query<IPolitics[], void>({
            query: () => `/politics`,
            transformResponse: (response: IPoliticsResponse) => {
                return response.data || [];
            },
        }),
    }),
});
