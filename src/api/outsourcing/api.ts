import { apiSlice } from "api/apiSlice";
import {
  IOutsourcingApplicationsRequest,
  IOutsourcingApplicationsTableRow,
  IOutsourcingApplicationsApi,
  IOutsourcingApplicationsTableContentApi,
  IOutsourcingApplicationsResponse,
  IOutsourcingEmployeesRequest,
  IOutsourcingEmployeesResponse,
  IOutsourcingEmployeesTableRow,
  IOutsourcingEmployeeAddRequest,
  IOutsourcingEmployeesApiResponse,
  IExcelUploadOutsourcingEmployeesRequest,
  IOutsourcingEmployeeDeleteRequest,
} from "./types";
import {
  getTableApplicationsContent,
  getTableEmployeesContent,
  updateEmployees,
} from "./util";
import { current } from "@reduxjs/toolkit";
import { ICommonResponse } from "api/types";

export const outsourcingApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOtsourcingApplications: builder.query<
      IOutsourcingApplicationsResponse,
      IOutsourcingApplicationsRequest
    >({
      query: (params) =>
        `/outsourcing/applications/${params.supplierCode}/${params.dateFrom}/${params.dateTo}/${params.stores}`,
      transformResponse: (response: {
        data: IOutsourcingApplicationsTableContentApi[];
      }) => {
        return getTableApplicationsContent(response);
      },
    }),
    getOtsourcingEmployees: builder.query<
      IOutsourcingEmployeesResponse,
      IOutsourcingEmployeesRequest
    >({
      query: (params) =>
        `/outsourcing/employees/${params.supplierCode}/${params.stores}`,
      transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
        return getTableEmployeesContent(response);
      },
    }),
    addOtsourcingEmployee: builder.mutation<
      IOutsourcingEmployeesResponse,
      IOutsourcingEmployeeAddRequest
    >({
      query: (body) => {
        return {
          url: `/outsourcing/employees/${body.supplierCode}`,
          method: "POST",
          body: {
            name: body.name,
            city: body.cityGuid,
            date: body.date,
          },
        };
      },
      transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
        return getTableEmployeesContent(response);
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        try {
          const response = await queryFulfilled;
          updateEmployees(
            params.supplierCode,
            params.stores,
            response.data,
            dispatch
          );
        } catch {}
      },
    }),
    postFileEmployees: builder.mutation<
      IOutsourcingEmployeesResponse,
      IExcelUploadOutsourcingEmployeesRequest
    >({
      query: (body) => {
        return {
          url: `/outsourcing/employees/excel/${body.supplierCode}`,
          method: "POST",
          body: { data: body.data },
        };
      },
      transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
        return getTableEmployeesContent(response);
      },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        try {
          const response = await queryFulfilled;
          updateEmployees(
            params.supplierCode,
            params.stores,
            response.data,
            dispatch
          );
        } catch {}
      },
    }),
    deleteOtsourcingEmployee: builder.mutation<
      ICommonResponse,
      IOutsourcingEmployeeDeleteRequest
    >({
      query: (body) => {
        return {
          url: `/outsourcing/employees/${body.supplierCode}/${body.employeeGuid}`,
          method: "DELETE",
        };
      },
      // transformResponse: (response: IOutsourcingEmployeesApiResponse) => {
      //   return getTableEmployeesContent(response);
      // },
      async onQueryStarted(params, { dispatch, queryFulfilled }) {
        try {
          const response = await queryFulfilled;
          dispatch(
            outsourcingApi.util.updateQueryData(
              "getOtsourcingEmployees",
              { supplierCode: params.supplierCode, stores: params.stores },
              (draft) => {
                draft.tableContent = draft.tableContent.filter(
                  (i) => i.employeeGuid !== params.employeeGuid
                );
              }
            )
          );
        } catch {}
      },
    }),
  }),
});
