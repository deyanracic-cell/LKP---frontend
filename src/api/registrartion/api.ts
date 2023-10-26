import { apiSlice } from "api/apiSlice";
import { IPartnerInfoByInnResponse, IRegisterPartnerRequest } from "./types";
import { IValueLabel } from "types";
import { ICommonResponse } from "api/types";

export const registrationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPartnerTypes: builder.query<IValueLabel[], void>({
      query: () => `/registration/partner_types`,
      transformResponse: (response: { data: {code: string, name: string}[] }) => {
        return response.data.map((i)=> ({value: i.code, label: i.name}));
      },
    }),
    getWaresGroups: builder.query<IValueLabel[], void>({
      query: () => `/registration/wares_groups`,
      transformResponse: (response: { data: {code: string, name: string}[] }) => {
        return response.data.map((i)=> ({value: i.code, label: i.name}));
      },
    }),
    getServices: builder.query<IValueLabel[], void>({
      query: () => `/registration/services`,
      transformResponse: (response: { data: {code: string, name: string}[] }) => {
        return response.data.map((i)=> ({value: i.code, label: i.name}));
      },
    }),
    getPartnerInfoByInn: builder.query<IPartnerInfoByInnResponse, string>({
      query: (inn) => `/registration/info/inn/${inn}`,
    }),
    registerPartner: builder.mutation<
      ICommonResponse,
      IRegisterPartnerRequest
    >({
      query: (params) => {
        return {
          url: `/registration/partner`,
          method: "POST",
          body: params,
        };
      },
    }),
  }),
});
