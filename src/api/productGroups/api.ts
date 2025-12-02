import { apiSlice } from '../apiSlice';
import { IProductGroupsResponse } from './types';

export const productGroupsApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAll: build.query<
            IProductGroupsResponse,
            {
                supplierId: string;
            }
        >({
            query: ({ supplierId }) => ({
                url: `comm/supplier/wares_groups/${supplierId}`,
            }),
        }),
    }),
});

export const { useGetAllQuery } = productGroupsApi;
