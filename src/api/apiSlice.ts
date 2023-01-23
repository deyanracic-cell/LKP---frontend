import { createApi } from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";
import { baseQueryWithReauth } from "services";

export const API_REDUCER_KEY = "apiSlice";
export const mutex = new Mutex();
export const apiSlice = createApi({
  reducerPath: API_REDUCER_KEY,
  baseQuery: baseQueryWithReauth,

  tagTypes: ["Invoices", "Register", "InvoicesFilters", "Settings"],
  endpoints: (builder) => ({}),
});
