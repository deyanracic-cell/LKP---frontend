/* eslint-disable */

import { createApi } from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';
import { baseQueryWithoutAuth, baseQueryWithReauth } from 'services';

export const API_REDUCER_KEY = 'apiSlice';
export const mutex = new Mutex();
export const apiSlice = createApi({
    reducerPath: API_REDUCER_KEY,
    baseQuery: baseQueryWithReauth,

    tagTypes: ['Invoices', 'Register', 'InvoicesFilters', 'Settings', 'Templates', 'Template'],
    endpoints: (builder) => ({}),
});
export const apiSliceWithoutAuth = createApi({
    reducerPath: 'apiSliceWithoutAuth',
    baseQuery: baseQueryWithoutAuth,

    tagTypes: ['Registration'],
    endpoints: (builder) => ({}),
});
