import { apiSlice } from '../apiSlice';
import {
    IMerchandisingScheduleDetailResponse,
    IMerchandisingScheduleTemplateCreateResponse,
    IMerchandisingScheduleTemplateDetail,
    IMerchandisingScheduleTemplateResponse,
} from './types';

export const merchandisingScheduleTemplatesApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllTemplates: build.query<
            IMerchandisingScheduleTemplateResponse,
            {
                supplierId: string;
            }
        >({
            query: ({ supplierId }) => ({
                url: `merchandising/schedules/templates/list?supplierId=${supplierId}`,
            }),
            transformResponse: (response: IMerchandisingScheduleTemplateResponse) => {
                return {
                    ...response,
                    data: [...response.data].reverse(),
                };
            },
            providesTags: (_res, _err, { supplierId }) => [{ type: 'Templates', id: supplierId }],
        }),

        getTemplateByGUID: build.query<
            IMerchandisingScheduleDetailResponse,
            {
                supplierId: string;
                guid?: string;
            }
        >({
            query: ({ supplierId, guid }) => ({
                url: `merchandising/schedules/templates/template/${guid}?supplierId=${supplierId}`,
            }),
            providesTags: (_res, _err, { guid }) => (guid ? [{ type: 'Template', id: guid }] : []),
        }),

        createTemplate: build.mutation<
            IMerchandisingScheduleTemplateCreateResponse,
            { body: IMerchandisingScheduleTemplateDetail; params: { supplierId: string } }
        >({
            query: ({ body, params }) => ({
                url: `merchandising/schedules/templates/create`,
                method: 'POST',
                params,
                body,
            }),
            invalidatesTags: (_res, _err, { params }) => [
                { type: 'Templates', id: params.supplierId },
            ],
        }),

        updateTemplate: build.mutation<
            IMerchandisingScheduleTemplateDetail,
            { body: IMerchandisingScheduleTemplateDetail; params: { supplierId: string } }
        >({
            query: ({ body, params }) => ({
                url: `merchandising/schedules/templates/template/${body.guid}`,
                method: 'PATCH',
                params,
                body,
            }),
            invalidatesTags: (_res, _err, { params }) => [
                { type: 'Templates', id: params.supplierId },
            ],
        }),
        deleteTemplate: build.mutation<
            IMerchandisingScheduleTemplateDetail,
            { body: { deleteMark: boolean; guid: string; supplierId: string } }
        >({
            query: ({ body }) => ({
                url: `merchandising/schedules/templates/template/${body.guid}`,
                method: 'PATCH',
                body,
            }),
            invalidatesTags: (_res, _err, { body }) => [{ type: 'Templates', id: body.supplierId }],
        }),
    }),
});

export const {
    useGetAllTemplatesQuery: useGetAllMerchandisingTemplates,
    useCreateTemplateMutation: useCreateMerchandisingTemplate,
    useGetTemplateByGUIDQuery: useGetMerchandisingTemplateByGUID,
    useUpdateTemplateMutation: useUpdateMerchandisingTemplate,
    useDeleteTemplateMutation: useDeleteMerchandisingTemplate,
} = merchandisingScheduleTemplatesApi;
