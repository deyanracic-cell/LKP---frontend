import { apiSlice } from '../apiSlice';
import { SchedulesQuery, SchedulesResponse } from './types';

export const merchandiserScheduleReportApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getMerchandiserSchedules: build.query<SchedulesResponse, SchedulesQuery>({
            query: (params) => {
                return {
                    url: `merchandising/report/schedules`,
                    params,
                    method: 'GET',
                };
            },
        }),
    }),
});

export const { useLazyGetMerchandiserSchedulesQuery } = merchandiserScheduleReportApi;
