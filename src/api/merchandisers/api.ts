import { message, notification } from 'antd';
import dayjs from 'dayjs';

import { parseFio } from '../../utils/merchandising';
import { apiSlice } from '../apiSlice';
import {
    IMerchandiserDetail,
    IMerchandiserDetailApi,
    IMerchandiserDetailQueryParams,
    IMerchandiserPhotoResponse,
    IMerchandisersQueryParams,
    IMerchandisersResponse,
} from './types';

export const merchandisersApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getMerchandisers: build.query<IMerchandisersResponse, IMerchandisersQueryParams>({
            query: (params) => ({
                url: `merchandising/merchandisers`,
                params,
            }),
        }),

        createMerchandiser: build.mutation<
            IMerchandiserDetail,
            Omit<IMerchandiserDetailApi, 'photo' | 'photoName'> & {
                supplierId: string;
            }
        >({
            query: (body) => ({
                url: `merchandising/merchandisers`,
                method: 'POST',
                body,
            }),
            async onQueryStarted(arg, { queryFulfilled }) {
                try {
                    await queryFulfilled;
                } catch {
                    message.error('Ошибка при добавлении мерчандайзера');
                }
            },
            transformResponse: (response: {
                data: IMerchandiserDetailApi;
            }): IMerchandiserDetail => {
                const { fio, dateOfBirth, ...rest } = response.data;

                return {
                    ...rest,
                    ...parseFio(fio),
                    dateOfBirth: dayjs(dateOfBirth),
                };
            },
        }),
        getMerchandiserByGuid: build.query<IMerchandiserDetail, IMerchandiserDetailQueryParams>({
            query: ({ guid, supplierId }) => ({
                url: `merchandising/merchandisers/${guid}`,
                params: { supplierId },
            }),
            transformResponse: (response: {
                data: IMerchandiserDetailApi;
            }): IMerchandiserDetail => {
                const { fio, dateOfBirth, ...rest } = response.data;

                return {
                    ...rest,
                    ...parseFio(fio),
                    dateOfBirth: dayjs(dateOfBirth),
                };
            },
            keepUnusedDataFor: 0,
        }),
        getMerchandiserPhotoByGuid: build.query<
            IMerchandiserPhotoResponse,
            IMerchandiserDetailQueryParams
        >({
            query: ({ guid, supplierId }) => ({
                url: `merchandising/merchandisers/${guid}/photo`,
                params: { supplierId },
            }),
            async onQueryStarted(_arg, { queryFulfilled }) {
                try {
                    await queryFulfilled;
                } catch {
                    notification.open({
                        type: 'error',
                        message: 'Ошибка',
                        description: 'Не удалось получить фото сотрудника',
                    });
                }
            },
        }),
        updateMerchandiser: build.mutation<
            IMerchandiserDetail,
            {
                guid: string;
                data: Partial<IMerchandiserDetailApi> & { supplierId: string };
            }
        >({
            query: ({ guid, data }) => ({
                url: `merchandising/merchandisers/${guid}`,
                method: 'PATCH',
                body: data,
            }),
            async onQueryStarted(arg, { queryFulfilled }) {
                try {
                    await queryFulfilled;
                } catch {
                    message.error('Ошибка при сохранении мерчандайзера');
                }
            },
            transformResponse: (response: {
                data: IMerchandiserDetailApi;
            }): IMerchandiserDetail => {
                const { fio, dateOfBirth, ...rest } = response.data;

                return {
                    ...rest,
                    ...parseFio(fio),
                    dateOfBirth: dayjs(dateOfBirth),
                };
            },
        }),
    }),
});

export const getMerchandisersQuery = merchandisersApi.endpoints.getMerchandisers.initiate;

export const {
    useCreateMerchandiserMutation,
    useUpdateMerchandiserMutation,
    useGetMerchandisersQuery,
} = merchandisersApi;

export const { useGetMerchandiserByGuidQuery, useGetMerchandiserPhotoByGuidQuery } =
    merchandisersApi;
