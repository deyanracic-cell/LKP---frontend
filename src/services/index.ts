// Need to use the React-specific entry point to import createApi
import {
    BaseQueryFn,
    createApi,
    FetchArgs,
    fetchBaseQuery,
    FetchBaseQueryError,
  } from "@reduxjs/toolkit/query/react";
  import { Mutex } from "async-mutex";
  import { BASE_URL } from "modules/api";
  import { AUTH_REFRESH_TOKEN } from "modules/endpoints";
  import { API_VERSION } from "modules/endpoints/base";
  import { lsAccessToken, lsSaveToken } from "modules/local_storage/token";
  import { IRootState } from "redux/reducers/state";
  import { IToken, ITokenData, ResponseSegmentsType } from "types";
  
  const baseQueryWithoutAuth = fetchBaseQuery({
    baseUrl: `${BASE_URL}`,
  });
  
  export const baseQuery = fetchBaseQuery({
    baseUrl: `${BASE_URL}${API_VERSION}`,
    prepareHeaders: (headers, { getState }) => {
      // const t = (getState() as IRootState)
      // const token = (getState() as IRootState).auth.accessToken;
      const token = lsAccessToken();
      headers.set("Content-Type", "application/json");
      headers.set("Allowed-Origins", "*");
      if (token) {
        headers.set("authorization", `JWT ${token}`);
      }
      return headers;
    },
  });
  const mutex = new Mutex();
  
 export const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
  > = async (args, api, extraOptions) => {
    await mutex.waitForUnlock();
    let result = await baseQuery(args, api, extraOptions);
    //   if (true) {
    if (result.error && result.error.status === 401) {
      if (!mutex.isLocked()) {
        // try to get a new token
        const refresh = lsAccessToken();
        const refreshResult = await baseQueryWithoutAuth(
          {
            url: AUTH_REFRESH_TOKEN,
            method: "POST",
            body: { refreshToken: refresh },
          },
          api,
          extraOptions
        );
        if (refreshResult.data) {
          lsSaveToken({ data: refreshResult.data as ITokenData });
          // store the new token
          //   api.dispatch(tokenReceived(refreshResult.data));
          // retry the initial query
          result = await baseQuery(args, api, extraOptions);
        } else {
          window.location.href = "/";
          //   api.dispatch(loggedOut());
        }
      } else {
        await mutex.waitForUnlock();
        result = await baseQuery(args, api, extraOptions);
      }
    }
    return result;
  };
  
  // Define a service using a base URL and expected endpoints
  export const newApi = createApi({
    reducerPath: "newApi",
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
      getSegments: builder.query<ResponseSegmentsType, string>({
        query: (name) => `/comm/core/segments`,
      }),
    }),
  });
  
  // Export hooks for usage in functional components, which are
  // auto-generated based on the defined endpoints
  export const { useLazyGetSegmentsQuery} = newApi;
  