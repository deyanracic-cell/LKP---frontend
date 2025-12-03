import { apiSlice } from 'api/apiSlice';

import {
    ICheckBitrixPortalResponse,
    IRedirection1CRequest,
    IRedirection1CResponse,
    ISmsResultRequest,
    ISmsResultResponse,
} from './types';

export const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => {
        return {
            getSmsResult: builder.query<ISmsResultResponse, ISmsResultRequest>({
                query: (params) => {
                    return `/auth/sms_result/${params.login}/${params.phone}`;
                },
            }),
            checkBitrixPortal: builder.query<ICheckBitrixPortalResponse, void>({
                query: () => {
                    return '/auth/checkPortal';
                },
            }),
            redirection1C: builder.query<IRedirection1CResponse, IRedirection1CRequest>({
                query: (params) => {
                    return `/auth/redirection1C?email=${params.email}&company=${params.company}`;
                },
            }),
        };
    },
});
