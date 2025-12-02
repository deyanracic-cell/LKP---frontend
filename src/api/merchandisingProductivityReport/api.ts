import { apiSlice } from '../apiSlice';
import type { ProductivityReportParams } from './types';
import { IProductivityReportResponse } from './types';

export const merchandisingProductivityReportApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getProductivityReport: build.query<IProductivityReportResponse, ProductivityReportParams>({
            query: (params) => ({
                url: 'merchandising/report/productivity',
                params,
            }),
            transformResponse: (response: IProductivityReportResponse) => response,
        }),
    }),
});

export const { useGetProductivityReportQuery } = merchandisingProductivityReportApi;
