/* eslint-disable */

import { apiSlice } from "api/apiSlice"
import {
    IPartnerInfoByInnResponse,
    IRegisterPartnerRequest,
    IWaresGroupsRegistrationResponse,
} from "./types"
import { IValueLabel } from "types"
import {
    ICheckEmailResponse,
    ICheckPhoneRequest,
    ICheckPhoneResponse,
    IRegisterPartnerResponse,
} from "api/types"
import { getServiceData, getTreeData } from "./util"
import { ILegitimacy, IWaresGroupsComm } from "api/common/types"
import { getWaresGroupData } from "api/common/util"

export const registrationApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getPartnerTypes: builder.query<IValueLabel[], void>({
            query: () => `/registration/partner_types`,
            transformResponse: (response: {
                data: { code: string; name: string }[]
            }) => {
                return response.data.map((i) => ({
                    value: i.code,
                    label: i.name,
                }))
            },
        }),
        getWaresGroups: builder.query<IWaresGroupsRegistrationResponse, void>({
            query: () => `/registration/wares_groups`,
            // transformResponse: (response: { data: IWaresGroupsComm[] }) => {
            //     return {
            //         options: getTreeData(response.data),
            //         result: response.data,
            //     }
            // },
            transformResponse: (response: { data: IWaresGroupsComm[] }) => {
                return getWaresGroupData(response.data)
            },
        }),
        getServices: builder.query<IValueLabel[], void>({
            query: () => `/registration/services`,
            transformResponse: (response: {
                data: { code: string; title: string; description: string }[]
            }) => {
                return getServiceData(response.data)
            },
        }),
        getLegitimacy: builder.query<ILegitimacy[], void>({
            query: () => `/registration/legitimacy`,
            transformResponse: (response: { data: ILegitimacy[] }) => {
                return response.data
            },
        }),
        getPartnerInfoByInn: builder.query<IPartnerInfoByInnResponse, string>({
            query: (inn) => `/registration/info/inn/${inn}`,
        }),
        registerPartner: builder.mutation<
            IRegisterPartnerResponse,
            IRegisterPartnerRequest
        >({
            query: (params) => {
                return {
                    url: `/registration/partner`,
                    method: "POST",
                    body: params,
                }
            },
        }),
        checkEmail: builder.query<ICheckEmailResponse, string>({
            query: (email) => {
                return `registration/check_supplier?email=${email}`
            },
        }),

        checkPhone: builder.query<ICheckPhoneResponse, ICheckPhoneRequest>({
            query: (params) => {
                return `registration/check_supplier?phone=${params.params.phone}&inn=${params.params.inn}`
            },
        }),
    }),
})
