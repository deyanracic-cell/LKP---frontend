import { apiSlice } from "api/apiSlice";
import { IPartnerInfoByInnResponse, IPartnerTypesResponse } from "./types";

export const registrationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPartnerTypes: builder.query<IPartnerTypesResponse[], void>({
      query: () => `/registration/partner_types`,
      transformResponse: (response: { data: {code: string, name: string}[] }) => {
        return response.data.map((i)=> ({value: i.code, label: i.name}));
      },
    }),
    getPartnerInfoByInn: builder.query<IPartnerInfoByInnResponse, string>({
      query: (inn) => `/registration/info/inn/${inn}`,
    }),
  }),
});
