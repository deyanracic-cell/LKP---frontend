import { apiSlice } from "api/apiSlice";
import { ISupplierDataByName } from "types";
import { getSupplierByNameAutocompleteData } from "./util";
import {
  ICitiesResponse,
  IContactsResponse,
  IFileDelRequest,
  IFilePostRequest,
  IFilePostResponse,
  IFilesSystemsResponse,
  IFormSupplierActiveRequest,
  IFormSupplierActiveResponse,
  IFreeDeliveryResponse,
  IOrganizationTypesResponse,
  ISaveFormPostRequest,
  ISupplierDataByNameResponse,
  ITaxSystemsResponse,
  ITempModesResponse,
} from "./types";
import { ICommonResponse, IValueLabelResponse } from "api/types";

export const formSupplierApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getFormSupplierActive: builder.query<IFormSupplierActiveResponse, IFormSupplierActiveRequest>({
      query: (params) => `/form_supplier/active/${params.userLogin}/${params.currentSupplier}`,
    }),
    getSupplierInfoByName: builder.query<ISupplierDataByNameResponse, string>({
      query: (text) => `/form_supplier/supplier/info/${text}`,
      transformResponse: (response: {
        data: { data: ISupplierDataByName }[];
      }) => {
        return {
          options: getSupplierByNameAutocompleteData(response.data),
          result: response.data,
        };
      },
    }),
    getOrganizationTypes: builder.query<IOrganizationTypesResponse, void>({
      query: () => `/form_supplier/organization_types`,
    }),
    getOrganizationStatusTrademark: builder.query<IValueLabelResponse, void>({
      query: () => `/form_supplier/organization_status/trademark`,
    }),
    getCommercialOfferTypes: builder.query<IValueLabelResponse, void>({
      query: () => `/form_supplier/commercial_offer/types`,
    }),
    getMethodOfSendingGoods: builder.query<IValueLabelResponse, void>({
      query: () => `/form_supplier/method_sending`,
    }),
    getConditionsOfSendingGoods: builder.query<IValueLabelResponse, void>({
      query: () => `/form_supplier/conditions_sending`,
    }),
    getFreeDeliveryTypes: builder.query<IFreeDeliveryResponse, void>({
      query: () => `/form_supplier/free_delivery`,
    }),
    getTempModes: builder.query<ITempModesResponse, void>({
      query: () => `/form_supplier/temp_modes`,
    }),
    getTaxSystems: builder.query<ITaxSystemsResponse, void>({
      query: () => `/form_supplier/tax_systems`,
    }),
    getContacts: builder.query<IContactsResponse, void>({
      query: () => `/form_supplier/contacts`,
    }),
    getCities: builder.query<ICitiesResponse, void>({
      query: () => `/form_supplier/cities`,
    }),
    // getAreas: builder.query<IValueLabelResponse, void>({
    //   query: () => `/form_supplier/areas`,
    // }),
    getFiles: builder.query<IFilesSystemsResponse, void>({
      query: () => `/form_supplier/files`,
    }),
    postFile: builder.mutation<IFilePostResponse, IFilePostRequest>({
      query: (params) => {
        return {
          url: `/form_supplier/files`,
          method: "POST",
          body: params.formData,
        };
      },
    }),
    delFile: builder.mutation<ICommonResponse, IFileDelRequest>({
      query: (params) => {
        return {
          url: `/form_supplier/files/${params.formId}/${params.id}`,
          method: "DELETE",
          // body: params.formData,
        };
      },
    }),
    saveFormFirstStep: builder.mutation<IFormSupplierActiveResponse, ISaveFormPostRequest>({
      query: (body) => {
        return {
          url: `/form_supplier/first_step`,
          method: "POST",
          body: body,
        };
      },
    }),
    saveForm: builder.mutation<IFormSupplierActiveResponse, ISaveFormPostRequest>({
      query: (body) => {
        return {
          url: `/form_supplier`,
          method: "POST",
          body: body,
        };
      },
    }),
  }),
});
