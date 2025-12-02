import { apiSlice } from '../apiSlice';
import { DeactivationReportParams, DeactivationReportResponse } from './types';

export const merchandisersDeactivationReportApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getDeactivationReport: build.query<DeactivationReportResponse, DeactivationReportParams>({
            query: (params) => ({
                url: 'merchandising/report/deactivation',
                params,
            }),
        }),
    }),
});

export const { useGetDeactivationReportQuery } = merchandisersDeactivationReportApi;
