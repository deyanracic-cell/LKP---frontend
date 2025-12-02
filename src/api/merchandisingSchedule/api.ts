import { DeepPartial } from 'redux';

import { IScheduleDetailApi } from '../../types/merchandisingScheduleDetail';
import { apiSlice } from '../apiSlice';
import { ICommonResponse } from '../types';
import { IScheduleDetailResponse, IScheduleQueryParams, IScheduleResponse } from './types';

export const scheduleApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getSchedule: build.query<IScheduleResponse, IScheduleQueryParams>({
            query: ({ start, size, filter, supplierId, sort }) => ({
                url: `merchandising/schedules`,
                params: {
                    start,
                    size,
                    filter: JSON.stringify(filter),
                    sort: JSON.stringify(sort),
                    supplierId,
                },
            }),
        }),
    }),
});

export const { useGetScheduleQuery } = scheduleApi;

export const merchandisingScheduleDetailApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getByGuid: build.query<
            IScheduleDetailResponse,
            { guid: string; params: { supplierId: string } }
        >({
            query: ({ guid, params }) => ({
                url: `merchandising/schedules/${guid}`,
                params,
            }),
        }),
        create: build.mutation<
            IScheduleDetailResponse,
            DeepPartial<IScheduleDetailApi> & { supplierId: string }
        >({
            query: (body) => ({
                url: 'merchandising/schedules',
                method: 'POST',
                body,
            }),
        }),

        update: build.mutation<
            IScheduleDetailResponse,
            {
                guid: string;
                body: DeepPartial<IScheduleDetailApi> & {
                    supplierId: string;
                    fillWithAllMerchandisers?: boolean;
                };
            }
        >({
            query: ({ guid, body }) => ({
                url: `merchandising/schedules/${guid}`,
                method: 'PATCH',
                body,
            }),
        }),
        register: build.mutation<ICommonResponse, { guid: string; body: { supplierId: string } }>({
            query: ({ guid, body }) => ({
                url: `merchandising/schedules/${guid}/register `,
                method: 'POST',
                body,
            }),
        }),
    }),
});

export const getMerchandisingScheduleDetailQuery =
    merchandisingScheduleDetailApi.endpoints.getByGuid.initiate;

export const updateMerchandisingScheduleDetailMutation =
    merchandisingScheduleDetailApi.endpoints.update.initiate;

export const { useCreateMutation, useRegisterMutation } = merchandisingScheduleDetailApi;
