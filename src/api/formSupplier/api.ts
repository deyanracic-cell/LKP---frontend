import { apiSlice } from "api/apiSlice";
import { ISupplierDataByName, IValueLabel } from "types";
import { getSupplierByNameAutocompleteData } from "./util";
import { ISupplierDataByNameResponse } from "./types";

export const formSupplierApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSupplierInfoByName: builder.query<ISupplierDataByNameResponse, string>({
      query: (text) => `/form_supplier/supplier/info/${text}`,
      transformResponse: (response: { data: {data: ISupplierDataByName}[] }) => {
        return {options: getSupplierByNameAutocompleteData(response.data), result: response.data}
      },
    }),
  }),
});
